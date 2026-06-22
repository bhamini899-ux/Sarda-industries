# DispatchPro — Sales, Booking & Dispatch Management System

Enterprise-grade business operating system for tracking orders from booking through dispatch and pendency, built with React + Vite + Tailwind CSS.

## Demo Accounts

| Username | Password | Role |
|---|---|---|
| `Gopal` | `Gopal@4444` | Super Admin |
| `aayush` | `Aayush@4444` | Admin |
| `rahul` | `Rahul@4444` | Salesman |
| `kanhaiya` | `Kanhaiya@4444` | Salesman |

## Quick Start

```bash
npm install
npm run dev          # → http://localhost:5173
```

## Build & Deploy

```bash
npm run build        # → dist/
```

See `docs/DEPLOYMENT_GUIDE.md` for full GitHub + Netlify instructions.

## Architecture

The app runs on **mock data (localStorage)** by default — no backend required.
To connect real Firestore, follow `docs/FIREBASE_SETUP_GUIDE.md`.
The data abstraction layer (`src/data/dataService.js`) is the only file that
needs to change — no page or component imports Firebase directly.

## Pages & Roles

| Page | Super Admin | Admin | Salesman |
|---|---|---|---|
| Dashboard | ✅ | ✅ | ✅ (own orders) |
| Bookings | ✅ | ✅ | ✅ (own only) |
| Dispatch | ✅ | ✅ | — |
| Pendency Center | ✅ | ✅ | ✅ |
| Customers | ✅ | ✅ | — |
| Brands | ✅ | ✅ | — |
| Salesman Performance | ✅ | ✅ | ✅ |
| Reports | ✅ | ✅ | — |
| Activity Log | ✅ | ✅ | — |
| Calendar | ✅ | ✅ | ✅ |

## Tech Stack

- **React 18** + **Vite 5** — fast dev server, optimized production build
- **Tailwind CSS 3** — utility-first styling with custom design tokens
- **React Router 6** — client-side routing with protected routes
- **Recharts** — lightweight chart library (AreaChart, BarChart, LineChart)
- **Lucide React** — consistent icon set
- **Firebase 10** — pre-installed, wired as placeholder config; activate per setup guide

## File Structure

```
dispatch-pro/
├── docs/
│   ├── FIRESTORE_SCHEMA.md
│   ├── FIREBASE_SETUP_GUIDE.md
│   └── DEPLOYMENT_GUIDE.md
├── public/
│   └── _redirects           ← Netlify SPA routing fix
├── src/
│   ├── components/
│   │   ├── layout/          ← AppLayout, Sidebar, Topbar
│   │   └── ui/              ← RadialProgress, StatCard, DataTable, Modal, Form, Badge
│   ├── context/
│   │   └── AuthContext.jsx  ← Session management (swap for Firebase Auth)
│   ├── data/
│   │   ├── mockData.js      ← 42 seed bookings, 4 salesmen, 5 customers, 4 brands
│   │   └── dataService.js   ← THE ONLY FILE to change when connecting Firestore
│   ├── firebase/
│   │   └── config.js        ← Placeholder; add real credentials here
│   ├── pages/               ← One file per page/module
│   ├── utils/               ← calculations.js, formatters.js, notifications.js
│   ├── App.jsx              ← Router + role-protected route definitions
│   ├── main.jsx             ← React entry point
│   └── index.css            ← Tailwind base + custom utilities
├── netlify.toml
├── tailwind.config.js
├── vite.config.js
└── package.json
```
