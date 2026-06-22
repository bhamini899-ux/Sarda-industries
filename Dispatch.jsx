import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useAuth, AuthProvider } from './context/AuthContext'
import { ensureSeeded } from './data/dataService'
import AppLayout from './components/layout/AppLayout'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Bookings from './pages/Bookings'
import Dispatch from './pages/Dispatch'
import Pendency from './pages/Pendency'
import Customers from './pages/Customers'
import Brands from './pages/Brands'
import Salesmen from './pages/Salesmen'
import Reports from './pages/Reports'
import ActivityLog from './pages/ActivityLog'
import Calendar from './pages/Calendar'

// Seed localStorage once on app load
ensureSeeded()

function ProtectedRoute({ children, roles }) {
  const { user, loading } = useAuth()
  if (loading) {
    return (
      <div className="min-h-screen bg-canvas flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gold-400 flex items-center justify-center font-display font-bold text-ink-950">DP</div>
          <div className="w-5 h-5 border-2 border-gold-400 border-t-transparent rounded-full animate-spin" />
        </div>
      </div>
    )
  }
  if (!user) return <Navigate to="/login" replace />
  if (roles && !roles.includes(user.role)) return <Navigate to="/" replace />
  return children
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route
            element={
              <ProtectedRoute>
                <AppLayout />
              </ProtectedRoute>
            }
          >
            <Route path="/" element={<Dashboard />} />
            <Route path="/bookings" element={<Bookings />} />
            <Route
              path="/dispatch"
              element={
                <ProtectedRoute roles={['superadmin', 'admin']}>
                  <Dispatch />
                </ProtectedRoute>
              }
            />
            <Route path="/pendency" element={<Pendency />} />
            <Route
              path="/customers"
              element={
                <ProtectedRoute roles={['superadmin', 'admin']}>
                  <Customers />
                </ProtectedRoute>
              }
            />
            <Route
              path="/brands"
              element={
                <ProtectedRoute roles={['superadmin', 'admin']}>
                  <Brands />
                </ProtectedRoute>
              }
            />
            <Route path="/salesmen" element={<Salesmen />} />
            <Route
              path="/reports"
              element={
                <ProtectedRoute roles={['superadmin', 'admin']}>
                  <Reports />
                </ProtectedRoute>
              }
            />
            <Route
              path="/activity"
              element={
                <ProtectedRoute roles={['superadmin', 'admin']}>
                  <ActivityLog />
                </ProtectedRoute>
              }
            />
            <Route path="/calendar" element={<Calendar />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}
