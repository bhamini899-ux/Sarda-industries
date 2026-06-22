// ─────────────────────────────────────────────────────────────────────────
// DATA SERVICE — single source of truth for all reads/writes in the app.
//
// Every page imports from HERE, never from mockData.js directly and never
// from Firebase directly. Today this is backed by localStorage (seeded once
// from mockData.js) so the whole app works with zero backend setup.
//
// TO CONNECT REAL FIRESTORE LATER: replace the body of each function with
// the Firestore call shown in the comment above it. Function names, params,
// and return shapes are already 1:1 with the collections in
// /docs/FIRESTORE_SCHEMA.md, so no page or component needs to change.
// ─────────────────────────────────────────────────────────────────────────

import {
  seedBookings, seedDispatches, seedCustomers, seedBrands, seedSalesmen, seedUsers,
} from './mockData'

const KEYS = {
  bookings: 'dp_bookings',
  dispatches: 'dp_dispatches',
  customers: 'dp_customers',
  brands: 'dp_brands',
  salesmen: 'dp_salesmen',
  activity: 'dp_activity',
  seeded: 'dp_seeded_v1',
}

function load(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

function save(key, value) {
  localStorage.setItem(key, JSON.stringify(value))
}

export function ensureSeeded() {
  if (localStorage.getItem(KEYS.seeded)) return
  save(KEYS.bookings, seedBookings)
  save(KEYS.dispatches, seedDispatches)
  save(KEYS.customers, seedCustomers)
  save(KEYS.brands, seedBrands)
  save(KEYS.salesmen, seedSalesmen)
  save(KEYS.activity, [])
  localStorage.setItem(KEYS.seeded, '1')
}

export function resetDemoData() {
  localStorage.removeItem(KEYS.seeded)
  ensureSeeded()
}

function uid(prefix) {
  return `${prefix}-${Date.now()}-${Math.floor(Math.random() * 1000)}`
}

function logActivity(action, details, user) {
  const list = load(KEYS.activity, [])
  list.unshift({
    id: uid('act'),
    action,
    details,
    user: user?.name || 'System',
    timestamp: new Date().toISOString(),
  })
  save(KEYS.activity, list.slice(0, 200))
}

// ── BOOKINGS ────────────────────────────────────────────────────────────
// Firestore equivalent: getDocs(collection(db, 'bookings'))
export function getBookings() {
  ensureSeeded()
  return load(KEYS.bookings, [])
}

// Firestore equivalent: addDoc(collection(db, 'bookings'), data)
export function addBooking(data, user) {
  const bookings = getBookings()
  const nextNum = bookings.length + 1
  const booking = {
    id: uid('bk'),
    bookingNumber: `BK-${String(nextNum).padStart(5, '0')}`,
    status: 'Pending',
    notes: '',
    priority: 'Normal',
    ...data,
    amount: Number(data.quantity) * Number(data.rate),
  }
  bookings.unshift(booking)
  save(KEYS.bookings, bookings)
  logActivity('Booking Created', `${booking.bookingNumber} for ${data.quantity} units`, user)
  return booking
}

// Firestore equivalent: updateDoc(doc(db, 'bookings', id), data)
export function updateBooking(id, data, user) {
  const bookings = getBookings().map((b) =>
    b.id === id
      ? { ...b, ...data, amount: Number(data.quantity ?? b.quantity) * Number(data.rate ?? b.rate) }
      : b
  )
  save(KEYS.bookings, bookings)
  logActivity('Booking Updated', id, user)
}

// Firestore equivalent: deleteDoc(doc(db, 'bookings', id))
export function deleteBooking(id, user) {
  save(KEYS.bookings, getBookings().filter((b) => b.id !== id))
  save(KEYS.dispatches, getDispatches().filter((d) => d.bookingId !== id))
  logActivity('Booking Deleted', id, user)
}

// ── DISPATCHES ──────────────────────────────────────────────────────────
// Firestore equivalent: getDocs(collection(db, 'dispatches'))
export function getDispatches() {
  ensureSeeded()
  return load(KEYS.dispatches, [])
}

export function getDispatchesForBooking(bookingId) {
  return getDispatches().filter((d) => d.bookingId === bookingId)
}

// Firestore equivalent: addDoc(collection(db, 'dispatches'), data) + status recompute
export function addDispatch(data, user) {
  const dispatches = getDispatches()
  const nextNum = dispatches.length + 1
  const dispatch = {
    id: uid('dp'),
    dispatchNumber: `DP-${String(nextNum).padStart(5, '0')}`,
    notes: '',
    ...data,
    quantity: Number(data.quantity),
  }
  dispatches.unshift(dispatch)
  save(KEYS.dispatches, dispatches)

  // auto-recompute booking status based on dispatched vs booked qty
  const booking = getBookings().find((b) => b.id === data.bookingId)
  if (booking) {
    const dispatchedTotal = dispatches
      .filter((d) => d.bookingId === booking.id)
      .reduce((sum, d) => sum + Number(d.quantity), 0)
    const status = dispatchedTotal >= booking.quantity
      ? 'Completed'
      : dispatchedTotal > 0
        ? 'Dispatched'
        : booking.status
    updateBooking(booking.id, { status }, user)
  }

  logActivity('Dispatch Updated', `${dispatch.dispatchNumber} — ${data.quantity} units against ${booking?.bookingNumber || data.bookingId}`, user)
  return dispatch
}

// ── CUSTOMERS ───────────────────────────────────────────────────────────
export function getCustomers() {
  ensureSeeded()
  return load(KEYS.customers, [])
}

export function addCustomer(data, user) {
  const customers = getCustomers()
  const customer = { id: uid('c'), ...data }
  customers.unshift(customer)
  save(KEYS.customers, customers)
  logActivity('Customer Added', customer.name, user)
  return customer
}

export function updateCustomer(id, data, user) {
  save(KEYS.customers, getCustomers().map((c) => (c.id === id ? { ...c, ...data } : c)))
  logActivity('Customer Updated', id, user)
}

// ── BRANDS ──────────────────────────────────────────────────────────────
export function getBrands() {
  ensureSeeded()
  return load(KEYS.brands, [])
}

export function addBrand(data, user) {
  const brands = getBrands()
  const brand = { id: uid('b'), status: 'active', ...data }
  brands.unshift(brand)
  save(KEYS.brands, brands)
  logActivity('Brand Created', brand.name, user)
  return brand
}

export function updateBrand(id, data, user) {
  save(KEYS.brands, getBrands().map((b) => (b.id === id ? { ...b, ...data } : b)))
  logActivity('Brand Updated', id, user)
}

export function deleteBrand(id, user) {
  save(KEYS.brands, getBrands().filter((b) => b.id !== id))
  logActivity('Brand Deleted', id, user)
}

// ── SALESMEN ────────────────────────────────────────────────────────────
export function getSalesmen() {
  ensureSeeded()
  return load(KEYS.salesmen, [])
}

export function addSalesman(data, user) {
  const salesmen = getSalesmen()
  const salesman = { id: uid('s'), monthlyTarget: 0, ...data }
  salesmen.unshift(salesman)
  save(KEYS.salesmen, salesmen)
  logActivity('Salesman Added', salesman.name, user)
  return salesman
}

export function updateSalesman(id, data, user) {
  save(KEYS.salesmen, getSalesmen().map((s) => (s.id === id ? { ...s, ...data } : s)))
  logActivity('Salesman Updated', id, user)
}

// ── ACTIVITY LOG ────────────────────────────────────────────────────────
export function getActivityLog() {
  ensureSeeded()
  return load(KEYS.activity, [])
}

// ── USERS (auth directory — see context/AuthContext.jsx for session logic) ─
export function getUsers() {
  return seedUsers
}
