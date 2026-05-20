import { CalendarPlus, Home, ListChecks, MapPin } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const navItems = [
  { to: '/', label: 'الرئيسية', icon: Home },
  { to: '/create', label: 'طلعة جديدة', icon: CalendarPlus },
  { to: '/outings', label: 'طلعاتي', icon: ListChecks },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-black/55 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3">
        <NavLink to="/" className="focus-ring flex items-center gap-2 rounded-2xl px-2 py-1">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white text-black shadow-glow">
            <MapPin className="h-5 w-5" />
          </span>
          <span className="hidden text-base font-black text-white sm:block">وين نطلع؟</span>
        </NavLink>

        <div className="flex items-center gap-1 rounded-2xl border border-white/10 bg-white/[0.045] p-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `focus-ring inline-flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-extrabold transition sm:text-sm ${
                    isActive ? 'bg-white text-black' : 'text-white/70 hover:bg-white/[0.08] hover:text-white'
                  }`
                }
              >
                <Icon className="h-4 w-4" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
