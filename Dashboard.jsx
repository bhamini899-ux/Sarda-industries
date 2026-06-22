// Central place for every "how much is booked / dispatched / pending"
// calculation, so the formula is defined exactly once and every page
// (Dashboard, Pendency Center, Salesman, Brand, Customer views) agrees.

export function dispatchedQtyForBooking(bookingId, dispatches) {
  return dispatches
    .filter((d) => d.bookingId === bookingId)
    .reduce((sum, d) => sum + Number(d.quantity), 0)
}

export function pendingQtyForBooking(booking, dispatches) {
  const dispatched = dispatchedQtyForBooking(booking.id, dispatches)
  return Math.max(0, Number(booking.quantity) - dispatched)
}

export function enrichBookings(bookings, dispatches) {
  return bookings.map((b) => {
    const dispatchedQty = dispatchedQtyForBooking(b.id, dispatches)
    const pendingQty = Math.max(0, b.quantity - dispatchedQty)
    return {
      ...b,
      dispatchedQty,
      pendingQty,
      fulfillmentPct: b.quantity > 0 ? Math.min(100, Math.round((dispatchedQty / b.quantity) * 100)) : 0,
    }
  })
}

export function dashboardTotals(enriched) {
  const totalBooked = enriched.reduce((s, b) => s + b.quantity, 0)
  const totalDispatched = enriched.reduce((s, b) => s + b.dispatchedQty, 0)
  const totalPending = enriched.reduce((s, b) => s + b.pendingQty, 0)
  const totalRevenue = enriched.reduce((s, b) => s + b.amount, 0)
  return { totalBooked, totalDispatched, totalPending, totalRevenue }
}

function groupSum(enriched, keyFn, labelFn) {
  const map = new Map()
  enriched.forEach((b) => {
    const key = keyFn(b)
    if (!map.has(key)) {
      map.set(key, {
        key,
        label: labelFn(b),
        booked: 0,
        dispatched: 0,
        pending: 0,
        revenue: 0,
        orders: 0,
      })
    }
    const row = map.get(key)
    row.booked += b.quantity
    row.dispatched += b.dispatchedQty
    row.pending += b.pendingQty
    row.revenue += b.amount
    row.orders += 1
  })
  return Array.from(map.values()).sort((a, b) => b.pending - a.pending)
}

export function aggregateBySalesman(enriched, salesmen) {
  const byId = Object.fromEntries(salesmen.map((s) => [s.id, s.name]))
  return groupSum(enriched, (b) => b.salesmanId, (b) => byId[b.salesmanId] || 'Unassigned')
}

export function aggregateByBrand(enriched, brands) {
  const byId = Object.fromEntries(brands.map((b) => [b.id, b.name]))
  return groupSum(enriched, (b) => b.brandId, (b) => byId[b.brandId] || 'Unassigned')
}

export function aggregateByCustomer(enriched, customers) {
  const byId = Object.fromEntries(customers.map((c) => [c.id, c.name]))
  return groupSum(enriched, (b) => b.customerId, (b) => byId[b.customerId] || 'Unassigned')
}

export function aggregateByProduct(enriched) {
  return groupSum(enriched, (b) => b.product, (b) => b.product)
}

export function withinRange(dateStr, range) {
  if (range === 'all') return true
  const d = new Date(dateStr)
  const now = new Date()
  const startOfDay = (x) => new Date(x.getFullYear(), x.getMonth(), x.getDate())
  const today = startOfDay(now)

  if (range === 'today') return startOfDay(d).getTime() === today.getTime()
  if (range === 'yesterday') {
    const y = new Date(today); y.setDate(y.getDate() - 1)
    return startOfDay(d).getTime() === y.getTime()
  }
  if (range === 'week') {
    const weekAgo = new Date(today); weekAgo.setDate(weekAgo.getDate() - 7)
    return d >= weekAgo && d <= now
  }
  if (range === 'month') {
    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear()
  }
  if (range === 'quarter') {
    const monthsAgo = new Date(today); monthsAgo.setMonth(monthsAgo.getMonth() - 3)
    return d >= monthsAgo && d <= now
  }
  if (range === 'year') {
    return d.getFullYear() === now.getFullYear()
  }
  return true
}

export function dailyTrend(enriched, days = 14) {
  const map = new Map()
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date()
    d.setDate(d.getDate() - i)
    const key = d.toISOString().slice(0, 10)
    map.set(key, { date: key, revenue: 0, booked: 0, dispatched: 0 })
  }
  enriched.forEach((b) => {
    if (map.has(b.date)) {
      const row = map.get(b.date)
      row.revenue += b.amount
      row.booked += b.quantity
      row.dispatched += b.dispatchedQty
    }
  })
  return Array.from(map.values())
}
