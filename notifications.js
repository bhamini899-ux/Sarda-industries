import { useEffect, useRef, useState } from 'react'
import { Menu, Bell, LogOut, Search } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import { getBookings, getDispatches, getSalesmen, getCustomers, getBrands } from '../../data/dataService'
import { enrichBookings } from '../../utils/calculations'
import { deriveNotifications } from '../../utils/notifications'

const LEVEL_DOT = {
  teal: 'bg-teal-500', amber: 'bg-amber-500', gold: 'bg-gold-400', danger: 'bg-danger-500',
}

export default function Topbar({ onMenuClick, title }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [notifOpen, setNotifOpen] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const [notifications, setNotifications] = useState([])
  const notifRef = useRef(null)
  const userRef = useRef(null)

  useEffect(() => {
    const enriched = enrichBookings(getBookings(), getDispatches())
    setNotifications(deriveNotifications({
      enriched, salesmen: getSalesmen(), customers: getCustomers(), brands: getBrands(),
    }))
  }, [])

  useEffect(() => {
    function onClick(e) {
      if (notifRef.current && !notifRef.current.contains(e.target)) setNotifOpen(false)
      if (userRef.current && !userRef.current.contains(e.target)) setUserMenuOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [])

  return (
    <header className="sticky top-0 z-30 bg-canvas/80 backdrop-blur-md border-b border-ink-100">
      <div className="flex items-center justify-between gap-4 px-4 sm:px-6 py-3.5">
        <div className="flex items-center gap-3 min-w-0">
          <button onClick={onMenuClick} className="lg:hidden p-2 -ml-2 text-ink-600 hover:bg-ink-50 rounded-lg">
            <Menu size={20} />
          </button>
          <div className="min-w-0">
            <h1 className="font-display font-semibold text-lg text-ink-950 truncate">{title}</h1>
          </div>
        </div>

        <div className="hidden md:flex items-center flex-1 max-w-md">
          <div className="relative w-full">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-300" />
            <input
              placeholder="Search bookings, customers, brands..."
              className="w-full pl-9 pr-12 py-2 rounded-xl border border-ink-200 bg-white text-sm focus:border-gold-400 focus:ring-2 focus:ring-gold-100 outline-none transition-all"
              onKeyDown={(e) => {
                if (e.key === 'Enter' && e.currentTarget.value.trim()) {
                  navigate(`/bookings?q=${encodeURIComponent(e.currentTarget.value.trim())}`)
                }
              }}
            />
            <kbd className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-ink-300 border border-ink-200 rounded px-1.5 py-0.5">⌘K</kbd>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="relative" ref={notifRef}>
            <button
              onClick={() => setNotifOpen((o) => !o)}
              className="relative p-2.5 rounded-xl text-ink-500 hover:bg-ink-50 hover:text-ink-800 transition-colors"
            >
              <Bell size={19} />
              {notifications.length > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-danger-500 ring-2 ring-canvas" />
              )}
            </button>
            {notifOpen && (
              <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-cardHover border border-ink-100 overflow-hidden animate-fade-up">
                <div className="px-4 py-3 border-b border-ink-100 font-display font-semibold text-sm text-ink-950">Notifications</div>
                <div className="max-h-80 overflow-y-auto">
                  {notifications.length === 0 && (
                    <div className="px-4 py-8 text-center text-sm text-ink-400">All caught up — no alerts right now.</div>
                  )}
                  {notifications.map((n) => (
                    <div key={n.id} className="px-4 py-3 border-b border-ink-50 last:border-0 flex gap-2.5 items-start hover:bg-canvas/60">
                      <span className={`mt-1.5 w-1.5 h-1.5 rounded-full shrink-0 ${LEVEL_DOT[n.level]}`} />
                      <p className="text-xs text-ink-600 leading-relaxed">{n.message}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="relative" ref={userRef}>
            <button onClick={() => setUserMenuOpen((o) => !o)} className="flex items-center gap-2 p-1 pr-2 rounded-xl hover:bg-ink-50 transition-colors">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center font-display font-semibold text-xs text-white"
                style={{ backgroundColor: user?.avatarColor || '#C8973B' }}
              >
                {user?.name?.split(' ').map((n) => n[0]).join('').slice(0, 2)}
              </div>
              <span className="hidden sm:block text-sm font-medium text-ink-800">{user?.name?.split(' ')[0]}</span>
            </button>
            {userMenuOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-2xl shadow-cardHover border border-ink-100 overflow-hidden animate-fade-up p-1.5">
                <div className="px-3 py-2 text-xs text-ink-400 capitalize">Signed in as {user?.role}</div>
                <button
                  onClick={logout}
                  className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-sm text-danger-500 hover:bg-danger-50 transition-colors"
                >
                  <LogOut size={15} /> Log out
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
