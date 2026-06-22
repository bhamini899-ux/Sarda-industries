import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard, ClipboardList, Truck, Hourglass, Users, Tag,
  Trophy, FileBarChart, History, Calendar, X,
} from 'lucide-react'
import { useAuth } from '../../context/AuthContext'

const NAV = [
  {
    group: 'Workspace',
    items: [
      { to: '/', label: 'Dashboard', icon: LayoutDashboard, roles: ['superadmin', 'admin', 'salesman'] },
      { to: '/bookings', label: 'Bookings', icon: ClipboardList, roles: ['superadmin', 'admin', 'salesman'] },
      { to: '/dispatch', label: 'Dispatch', icon: Truck, roles: ['superadmin', 'admin'] },
      { to: '/pendency', label: 'Pendency Center', icon: Hourglass, roles: ['superadmin', 'admin', 'salesman'] },
    ],
  },
  {
    group: 'Manage',
    items: [
      { to: '/customers', label: 'Customers', icon: Users, roles: ['superadmin', 'admin'] },
      { to: '/brands', label: 'Brands', icon: Tag, roles: ['superadmin', 'admin'] },
      { to: '/salesmen', label: 'Salesmen', icon: Trophy, roles: ['superadmin', 'admin', 'salesman'] },
    ],
  },
  {
    group: 'Insights',
    items: [
      { to: '/reports', label: 'Reports', icon: FileBarChart, roles: ['superadmin', 'admin'] },
      { to: '/activity', label: 'Activity Log', icon: History, roles: ['superadmin', 'admin'] },
      { to: '/calendar', label: 'Calendar', icon: Calendar, roles: ['superadmin', 'admin', 'salesman'] },
    ],
  },
]

export default function Sidebar({ open, onClose }) {
  const { user } = useAuth()

  return (
    <>
      {open && <div className="fixed inset-0 bg-ink-950/50 z-40 lg:hidden" onClick={onClose} />}
      <aside className={`fixed lg:sticky top-0 left-0 h-screen w-64 bg-ink-950 text-white flex flex-col z-50 transition-transform duration-300 ${open ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        <div className="flex items-center justify-between px-5 py-5 border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gold-400 flex items-center justify-center font-display font-bold text-ink-950 text-sm">DP</div>
            <div>
              <div className="font-display font-bold text-[15px] leading-none">DispatchPro</div>
              <div className="text-[10px] text-ink-300 mt-0.5 tracking-wide">BUSINESS OS</div>
            </div>
          </div>
          <button onClick={onClose} className="lg:hidden text-ink-300 hover:text-white">
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
          {NAV.map((section) => {
            const items = section.items.filter((i) => i.roles.includes(user?.role))
            if (items.length === 0) return null
            return (
              <div key={section.group}>
                <div className="px-3 text-[10px] font-semibold tracking-widest text-ink-400 uppercase mb-2">{section.group}</div>
                <div className="space-y-1">
                  {items.map((item) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.to === '/'}
                      onClick={onClose}
                      className={({ isActive }) =>
                        `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors relative ${
                          isActive ? 'bg-white/10 text-white' : 'text-ink-300 hover:bg-white/5 hover:text-white'
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          {isActive && <span className="absolute left-0 top-1.5 bottom-1.5 w-[3px] rounded-full bg-gold-400" />}
                          <item.icon size={17} strokeWidth={2} />
                          {item.label}
                        </>
                      )}
                    </NavLink>
                  ))}
                </div>
              </div>
            )
          })}
        </nav>

        <div className="p-4 border-t border-white/10">
          <div className="flex items-center gap-3 px-2">
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center font-display font-semibold text-xs text-ink-950"
              style={{ backgroundColor: user?.avatarColor || '#C8973B' }}
            >
              {user?.name?.split(' ').map((n) => n[0]).join('').slice(0, 2)}
            </div>
            <div className="min-w-0">
              <div className="text-sm font-medium text-white truncate">{user?.name}</div>
              <div className="text-[11px] text-ink-300 capitalize">{user?.role}</div>
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}
