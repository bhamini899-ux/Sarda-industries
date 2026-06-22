# DispatchPro — Firestore Schema

Every collection below maps exactly to the localStorage keys used by `dataService.js`.
To connect real Firestore, swap the function bodies in `dataService.js` using the
Firestore calls shown in this document. Nothing else changes.

---

## Collections

### `bookings`
Stores each booking entry. Auto-ID recommended.

```
bookingNumber  : string   // "BK-00001" — generate on write
date           : string   // ISO date "2025-01-15"
customerId     : string   // ref to customers/{id}
salesmanId     : string   // ref to salesmen/{id}
brandId        : string   // ref to brands/{id}
product        : string   // free text with datalist suggestions
quantity       : number
rate           : number   // per unit
amount         : number   // quantity × rate, computed on write
notes          : string
priority       : "Low" | "Normal" | "High"
status         : "Pending" | "Processing" | "Dispatched" | "Completed"
```

Firestore queries used in `dataService.js`:
```js
// getBookings
getDocs(collection(db, 'bookings'))

// addBooking
addDoc(collection(db, 'bookings'), { ...data, createdAt: serverTimestamp() })

// updateBooking
updateDoc(doc(db, 'bookings', id), data)

// deleteBooking  — also delete linked dispatches in a batch:
const batch = writeBatch(db)
batch.delete(doc(db, 'bookings', id))
const q = query(collection(db, 'dispatches'), where('bookingId', '==', id))
const snap = await getDocs(q)
snap.forEach(d => batch.delete(d.ref))
await batch.commit()
```

---

### `dispatches`
Stores each partial or full dispatch event against a booking.

```
dispatchNumber : string   // "DP-00001"
bookingId      : string   // ref to bookings/{id}
date           : string   // ISO date
quantity       : number   // qty dispatched in this event
vehicleNumber  : string
notes          : string
```

After writing a dispatch, recompute the parent booking status:
```js
// Sum dispatched qty for bookingId, then:
const dispatchedTotal = snaps.reduce((s, d) => s + d.quantity, 0)
const status = dispatchedTotal >= booking.quantity
  ? 'Completed'
  : dispatchedTotal > 0 ? 'Dispatched' : booking.status
await updateDoc(doc(db, 'bookings', bookingId), { status })
```

---

### `customers`
```
name     : string
mobile   : string
city     : string
address  : string
gst      : string   // optional GST number
```

---

### `brands`
```
name   : string
status : "active" | "inactive"
```

---

### `salesmen`
```
name          : string
mobile        : string
city          : string
monthlyTarget : number   // ₹ monthly revenue target
joinDate      : string   // ISO date
```

---

### `activityLog`
Append-only audit trail. Write via Cloud Function or inline on each mutation.

```
action    : string   // "Booking Created" | "Dispatch Updated" | etc.
details   : string   // human-readable detail
user      : string   // user display name
timestamp : Timestamp
```

Firestore write:
```js
addDoc(collection(db, 'activityLog'), {
  action, details, user: user.name,
  timestamp: serverTimestamp(),
})
```

---

## Indexes to create in Firebase Console

For best query performance, add composite indexes for:

| Collection | Fields |
|---|---|
| `bookings` | `salesmanId ASC`, `date DESC` |
| `bookings` | `customerId ASC`, `date DESC` |
| `bookings` | `brandId ASC`, `status ASC` |
| `dispatches` | `bookingId ASC`, `date DESC` |
| `activityLog` | `timestamp DESC` |

---

## Security Rules (starter)

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    function isAuth() { return request.auth != null; }
    function isAdmin() {
      return get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role
             in ['admin', 'superadmin'];
    }

    match /bookings/{id}   { allow read: if isAuth(); allow write: if isAuth(); }
    match /dispatches/{id} { allow read: if isAuth(); allow write: if isAdmin(); }
    match /customers/{id}  { allow read: if isAuth(); allow write: if isAdmin(); }
    match /brands/{id}     { allow read: if isAuth(); allow write: if isAdmin(); }
    match /salesmen/{id}   { allow read: if isAuth(); allow write: if isAdmin(); }
    match /activityLog/{id}{ allow read: if isAdmin(); allow create: if isAuth(); }
  }
}
```
