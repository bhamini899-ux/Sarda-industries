// Seed / demo data. This file exists ONLY so the app is fully usable before
// Firestore is connected. Shapes here mirror the Firestore schema exactly
// (see /docs/FIRESTORE_SCHEMA.md), so swapping the data layer later does not
// require touching any page or component.

const today = new Date()
const daysAgo = (n) => {
  const d = new Date(today)
  d.setDate(d.getDate() - n)
  return d.toISOString().slice(0, 10)
}

export const seedUsers = [
  { id: 'u-gopal', name: 'Gopal', username: 'Gopal', role: 'superadmin', avatarColor: '#C8973B' },
  { id: 'u-aayush', name: 'Aayush Sharma', username: 'aayush', role: 'admin', avatarColor: '#188A6B' },
  { id: 'u-rahul', name: 'Rahul Verma', username: 'rahul', role: 'salesman', salesmanId: 's1', avatarColor: '#1F3A5F' },
  { id: 'u-kanhaiya', name: 'Kanhaiya Mishra', username: 'kanhaiya', role: 'salesman', salesmanId: 's2', avatarColor: '#DD8A2E' },
]

export const seedSalesmen = [
  { id: 's1', name: 'Rahul Verma', mobile: '9829011223', city: 'Bikaner', monthlyTarget: 600000, joinDate: '2024-02-01' },
  { id: 's2', name: 'Kanhaiya Mishra', mobile: '9314455667', city: 'Bikaner', monthlyTarget: 500000, joinDate: '2024-05-10' },
  { id: 's3', name: 'Suresh Choudhary', mobile: '9166778899', city: 'Sri Ganganagar', monthlyTarget: 450000, joinDate: '2023-11-20' },
  { id: 's4', name: 'Aayush Sharma', mobile: '9772233445', city: 'Bikaner', monthlyTarget: 550000, joinDate: '2023-08-15' },
]

export const seedBrands = [
  { id: 'b1', name: 'Softel Refined Oil', status: 'active' },
  { id: 'b2', name: 'Ampere Electric', status: 'active' },
  { id: 'b3', name: 'Gokul Agro', status: 'active' },
  { id: 'b4', name: 'Nutrivita Foods', status: 'active' },
]

export const seedCustomers = [
  { id: 'c1', name: 'Mahalaxmi Traders', mobile: '9001122334', city: 'Bikaner', address: 'Station Road, Bikaner', gst: '08AAACM1234B1Z5' },
  { id: 'c2', name: 'Shree Krishna Stores', mobile: '9002233445', city: 'Sri Ganganagar', address: 'Main Bazar, Sri Ganganagar', gst: '08AAACS5678C1Z2' },
  { id: 'c3', name: 'Ganpati Distributors', mobile: '9003344556', city: 'Hanumangarh', address: 'Bus Stand Road, Hanumangarh', gst: '08AAACG4321D1Z9' },
  { id: 'c4', name: 'New Bharat Agency', mobile: '9004455667', city: 'Bikaner', address: 'Rani Bazar, Bikaner', gst: '08AAACN8765E1Z3' },
  { id: 'c5', name: 'Vardhman Enterprises', mobile: '9005566778', city: 'Churu', address: 'Station Road, Churu', gst: '08AAACV2468F1Z7' },
]

const products = {
  b1: ['15L Jerrycan', '1L Bottle', '450ml Pouch'],
  b2: ['Ampere Magnus EX', 'Ampere Zeal EX', 'Ampere Primus'],
  b3: ['Mustard Oil 5L', 'Soya Chunks 1kg'],
  b4: ['Multigrain Atta 10kg', 'Besan 1kg'],
}

function genBookings() {
  const rows = []
  let n = 1
  const statuses = ['Pending', 'Processing', 'Dispatched', 'Completed']
  for (let i = 0; i < 42; i++) {
    const salesman = seedSalesmen[i % seedSalesmen.length]
    const customer = seedCustomers[i % seedCustomers.length]
    const brand = seedBrands[i % seedBrands.length]
    const prodList = products[brand.id]
    const product = prodList[i % prodList.length]
    const qty = [50, 80, 100, 120, 150, 200, 250, 300][i % 8]
    const rate = brand.id === 'b2' ? 68000 : [620, 980, 145, 210][i % 4]
    rows.push({
      id: `bk-${1000 + i}`,
      bookingNumber: `BK-${String(n++).padStart(5, '0')}`,
      date: daysAgo(Math.floor(Math.random() * 90)),
      customerId: customer.id,
      salesmanId: salesman.id,
      brandId: brand.id,
      product,
      quantity: qty,
      rate,
      amount: qty * rate,
      notes: '',
      priority: ['Low', 'Normal', 'High'][i % 3],
      status: statuses[i % statuses.length],
    })
  }
  return rows
}

export const seedBookings = genBookings()

function genDispatches() {
  const rows = []
  let n = 1
  seedBookings.forEach((b) => {
    if (b.status === 'Dispatched' || b.status === 'Completed') {
      const full = b.status === 'Completed'
      const firstQty = full ? b.quantity : Math.round(b.quantity * 0.6)
      rows.push({
        id: `dp-${2000 + n}`,
        dispatchNumber: `DP-${String(n++).padStart(5, '0')}`,
        bookingId: b.id,
        date: b.date,
        quantity: firstQty,
        vehicleNumber: `RJ07 GA ${1000 + n}`,
        notes: '',
      })
      if (!full) {
        rows.push({
          id: `dp-${2000 + n}`,
          dispatchNumber: `DP-${String(n++).padStart(5, '0')}`,
          bookingId: b.id,
          date: daysAgo(Math.max(0, Math.floor(Math.random() * 10))),
          quantity: Math.round(b.quantity * 0.2),
          vehicleNumber: `RJ07 GB ${1000 + n}`,
          notes: 'Partial dispatch',
        })
      }
    } else if (b.status === 'Processing' && Math.random() > 0.5) {
      rows.push({
        id: `dp-${2000 + n}`,
        dispatchNumber: `DP-${String(n++).padStart(5, '0')}`,
        bookingId: b.id,
        date: b.date,
        quantity: Math.round(b.quantity * 0.3),
        vehicleNumber: `RJ07 GC ${1000 + n}`,
        notes: '',
      })
    }
  })
  return rows
}

export const seedDispatches = genDispatches()
