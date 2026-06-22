// Notifications are DERIVED from live data, not hardcoded strings, so they
// stay true as bookings/dispatches change. Add more rules here as needed.

export function deriveNotifications({ enriched, salesmen, customers, brands }) {
  const alerts = []

  const totalPending = enriched.reduce((s, b) => s + b.pendingQty, 0)
  if (totalPending > 800) {
    alerts.push({
      id: 'n-total-pending',
      level: 'amber',
      message: `Total pending quantity has crossed ${totalPending.toLocaleString('en-IN')} units.`,
    })
  }

  salesmen.forEach((s) => {
    const own = enriched.filter((b) => b.salesmanId === s.id)
    const revenue = own.reduce((sum, b) => sum + b.amount, 0)
    const pct = s.monthlyTarget > 0 ? Math.round((revenue / s.monthlyTarget) * 100) : 0
    if (pct >= 100) {
      alerts.push({ id: `n-target-${s.id}`, level: 'teal', message: `${s.name} achieved ${pct}% of monthly target.` })
    } else if (pct >= 80) {
      alerts.push({ id: `n-target-close-${s.id}`, level: 'gold', message: `${s.name} is at ${pct}% of monthly target — close to goal.` })
    }
  })

  customers.forEach((c) => {
    const own = enriched.filter((b) => b.customerId === c.id)
    const pending = own.reduce((sum, b) => sum + b.pendingQty, 0)
    if (pending > 150) {
      alerts.push({ id: `n-cust-${c.id}`, level: 'danger', message: `${c.name} has an overdue pending quantity of ${pending} units.` })
    }
  })

  brands.forEach((b) => {
    const own = enriched.filter((x) => x.brandId === b.id)
    const pending = own.reduce((sum, x) => sum + x.pendingQty, 0)
    const booked = own.reduce((sum, x) => sum + x.quantity, 0)
    if (booked > 0 && pending / booked > 0.5) {
      alerts.push({ id: `n-brand-${b.id}`, level: 'amber', message: `${b.name} has over 50% of booked quantity still pending dispatch.` })
    }
  })

  return alerts.slice(0, 8)
}
