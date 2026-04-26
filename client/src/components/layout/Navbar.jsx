import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, Phone, ChevronDown } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { cn } from '../../utils/cn.js';

const ARCH_SERVICES = [
  { to: '/services/interior-design',   label: 'Interior Design Services',              icon: '🛋️' },
  { to: '/services/technical-drawing', label: 'Technical Drawing & Blueprint Services', icon: '📐' },
  { to: '/services/architecture',      label: 'Architectural Design Services',          icon: '🏛️' },
  { to: '/services/planning',          label: 'Planning Services',                      icon: '📋' },
  { to: '/services/renovation',        label: 'Renovation & Remodeling Design',         icon: '🔨' },
  { to: '/services/boq',               label: 'Bill of Quantities (BOQ) Services',      icon: '📊' },
  { to: '/services/town-planning',     label: 'Town Planning Services',                 icon: '🏙️' },
  { to: '/services/gps-survey',        label: 'GPS Survey Services',                    icon: '🛰️' },
  { to: '/services/web-development',   label: 'Web Development',                        icon: '🌐' },
  { to: '/services/graphic-design',    label: 'Graphic Designing',                      icon: '🎨' },
];

export default function Navbar({ onMenuClick }) {
  const [dropOpen, setDropOpen] = useState(false);
  const dropRef = useRef(null);
  const timerRef = useRef(null);
  const location = useLocation();

  useEffect(() => { setDropOpen(false); }, [location]);

  const openDrop  = () => { clearTimeout(timerRef.current); setDropOpen(true); };
  const closeDrop = () => { timerRef.current = setTimeout(() => setDropOpen(false), 150); };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/95 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">

        {/* Logo — Nadeem Architect */}
        <Link to="/" className="flex shrink-0 items-center gap-2.5" aria-label="Nadeem Architect — Home">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500 shadow-md shadow-amber-500/30">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6"/>
            </svg>
          </span>
          <div className="leading-tight">
            <span className="font-display block text-[17px] font-bold text-white">
              Nadeem <span className="text-amber-400">Architect</span>
            </span>
            <span className="block text-[10px] font-medium text-slate-500 -mt-0.5 tracking-wide">
              Architectural &amp; Digital Services
            </span>
          </div>
        </Link>

        {/* Desktop nav */}
        <ul className="hidden items-center gap-0.5 md:flex">
          {/* Home */}
          <li>
            <NavLink to="/" end className={({ isActive }) => cn('rounded-lg px-3.5 py-2 text-[13.5px] font-medium transition', isActive ? 'bg-amber-500/10 text-amber-400' : 'text-slate-400 hover:bg-slate-800 hover:text-white')}>
              Home
            </NavLink>
          </li>

          {/* Services with hover dropdown */}
          <li ref={dropRef} className="relative" onMouseEnter={openDrop} onMouseLeave={closeDrop}>
            <button className={cn('flex items-center gap-1 rounded-lg px-3.5 py-2 text-[13.5px] font-medium transition', dropOpen ? 'bg-amber-500/10 text-amber-400' : 'text-slate-400 hover:bg-slate-800 hover:text-white')}>
              Services <ChevronDown size={13} className={cn('transition-transform duration-200', dropOpen && 'rotate-180')} />
            </button>

            {/* Dropdown panel */}
            {dropOpen && (
              <div
                className="absolute left-0 top-full z-50 mt-1 w-72 overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 shadow-2xl shadow-black/50"
                onMouseEnter={openDrop}
                onMouseLeave={closeDrop}
              >
                <div className="p-2">
                  <p className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-slate-600">Architecture</p>
                  {ARCH_SERVICES.slice(0, 8).map(({ to, label, icon }) => (
                    <Link key={to} to={to}
                      className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-[13px] font-medium text-slate-300 transition hover:bg-amber-500/10 hover:text-amber-300"
                    >
                      <span className="text-base leading-none">{icon}</span>
                      {label}
                    </Link>
                  ))}
                  <div className="my-1.5 border-t border-slate-800" />
                  <p className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-slate-600">Digital</p>
                  {ARCH_SERVICES.slice(8).map(({ to, label, icon }) => (
                    <Link key={to} to={to}
                      className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-[13px] font-medium text-slate-300 transition hover:bg-sky-500/10 hover:text-sky-300"
                    >
                      <span className="text-base leading-none">{icon}</span>
                      {label}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </li>

          {/* Projects */}
          <li>
            <NavLink to="/projects" className={({ isActive }) => cn('rounded-lg px-3.5 py-2 text-[13.5px] font-medium transition', isActive ? 'bg-amber-500/10 text-amber-400' : 'text-slate-400 hover:bg-slate-800 hover:text-white')}>
              Projects
            </NavLink>
          </li>

          {/* About */}
          <li>
            <NavLink to="/about" className={({ isActive }) => cn('rounded-lg px-3.5 py-2 text-[13.5px] font-medium transition', isActive ? 'bg-amber-500/10 text-amber-400' : 'text-slate-400 hover:bg-slate-800 hover:text-white')}>
              About
            </NavLink>
          </li>

          {/* Contact */}
          <li>
            <NavLink to="/contact" className={({ isActive }) => cn('rounded-lg px-3.5 py-2 text-[13.5px] font-medium transition', isActive ? 'bg-amber-500/10 text-amber-400' : 'text-slate-400 hover:bg-slate-800 hover:text-white')}>
              Contact
            </NavLink>
          </li>
        </ul>

        {/* Right */}
        <div className="flex items-center gap-2">
          <a href="tel:+923007378028"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-amber-500 px-3.5 py-2 text-[13px] font-semibold text-white transition hover:bg-amber-600"
            aria-label="Call: 0300 7378028">
            <Phone size={13} strokeWidth={2.5} /> 0300 7378028
          </a>
          <button onClick={onMenuClick} aria-label="Open menu"
            className="rounded-xl p-2 text-slate-400 transition hover:bg-slate-800 hover:text-white md:hidden">
            <Menu size={20} />
          </button>
        </div>
      </nav>
    </header>
  );
}
