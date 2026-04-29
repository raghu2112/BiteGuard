import { NavLink } from 'react-router-dom';
import { Leaf, Bell } from 'lucide-react';

const navItems = [
  { path: '/', label: 'Dashboard' },
  { path: '/meals', label: 'Meals' },
  { path: '/insights', label: 'Insights' },
  { path: '/nearby', label: 'Nearby' },
  { path: '/profile', label: 'Profile' },
];

export default function Navbar() {
  return (
    <nav
      className="sticky top-0 z-50 bg-surface-lowest/80 backdrop-blur-xl"
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <NavLink to="/" className="flex items-center gap-2.5 group" aria-label="NourishIQ home">
          <div className="w-9 h-9 bg-gradient-to-br from-[#006e2f] to-[#22c55e] rounded-xl flex items-center justify-center group-hover:scale-105 transition-transform">
            <Leaf className="text-white" size={18} />
          </div>
          <span className="text-lg font-bold text-on-surface tracking-tight">
            Nourish<span className="text-[#006e2f]">IQ</span>
          </span>
        </NavLink>

        <div className="hidden md:flex items-center gap-1 bg-surface-container rounded-full p-1">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                isActive ? 'nav-link-active' : 'nav-link'
              }
              aria-label={`Navigate to ${item.label}`}
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button
            className="relative p-2 rounded-full hover:bg-surface-container transition-colors"
            aria-label="Notifications"
          >
            <Bell size={20} className="text-on-surface-variant" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-nourish-500 rounded-full" />
          </button>
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-nourish-400 to-nourish-600 flex items-center justify-center text-white font-semibold text-sm cursor-pointer hover:scale-105 transition-transform">
            AK
          </div>
        </div>
      </div>
    </nav>
  );
}
