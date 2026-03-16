import { NavLink } from 'react-router-dom'
import { Home, Trophy, User, Zap } from 'lucide-react'

const NAV_ITEMS = [
  { to: '/',            icon: Home,   label: 'Home'   },
  { to: '/leaderboard', icon: Trophy, label: 'Ranks'  },
  { to: '/profile',     icon: User,   label: 'Profile' },
]

export default function BottomNav() {
  return (
    <nav className="fixed bottom-0 inset-x-0 z-30 max-w-[430px] mx-auto">
      {/* Frosted glass effect */}
      <div className="bg-bg-surface/90 backdrop-blur-xl border-t border-border mx-0">
        {/* Safe area for iPhone home indicator */}
        <div className="flex items-center justify-around px-2 pt-2 pb-safe pb-4">
          {NAV_ITEMS.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `flex flex-col items-center gap-1 px-5 py-1.5 rounded-2xl transition-all duration-200 ${
                  isActive
                    ? 'text-brand-purple'
                    : 'text-white/30 hover:text-white/60'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <div className={`relative transition-all duration-200 ${isActive ? 'scale-110' : ''}`}>
                    <Icon className="w-6 h-6" strokeWidth={isActive ? 2.5 : 1.8} />
                    {isActive && (
                      <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-brand-purple" />
                    )}
                  </div>
                  <span className={`text-[11px] font-semibold tracking-wide transition-all ${isActive ? 'opacity-100' : 'opacity-60'}`}>
                    {label}
                  </span>
                </>
              )}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  )
}
