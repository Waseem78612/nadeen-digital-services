import { NavLink, Link } from 'react-router-dom';
import { X, Home, Briefcase, Info, Phone, MapPin, Clock, LogOut, FolderOpen, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { cn } from '../../utils/cn.js';

const ARCH = [
  { to:'/services/interior-design',   label:'Interior Design' },
  { to:'/services/technical-drawing', label:'Technical Drawing' },
  { to:'/services/architecture',      label:'Architectural Design' },
  { to:'/services/planning',          label:'Planning Services' },
  { to:'/services/renovation',        label:'Renovation & Remodeling' },
  { to:'/services/boq',               label:'BOQ Services' },
  { to:'/services/town-planning',     label:'Town Planning' },
  { to:'/services/gps-survey',        label:'GPS Survey' },
];
const DIGITAL = [
  { to:'/services/web-development',   label:'Web Development' },
  { to:'/services/graphic-design',    label:'Graphic Designing' },
];

export default function Sidebar({ isOpen, onClose }) {
  const [servOpen, setServOpen] = useState(false);

  return (
    <>
      <div onClick={onClose}
        className={cn('fixed inset-0 z-50 bg-black/60 backdrop-blur-sm transition-opacity duration-300',
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none')} />

      <aside className={cn(
        'fixed right-0 top-0 z-[51] flex h-full w-72 flex-col border-l border-slate-800 bg-slate-900 transition-transform duration-300 ease-in-out',
        isOpen ? 'translate-x-0' : 'translate-x-full'
      )}>
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 px-5 py-4">
          <Link to="/" onClick={onClose} className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-500">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5"><path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6"/></svg>
            </span>
            <span className="font-display text-[14px] font-bold text-white">Nadeem <span className="text-amber-400">Architect</span></span>
          </Link>
          <button onClick={onClose} className="rounded-lg p-1.5 text-slate-500 transition hover:bg-slate-800 hover:text-white">
            <X size={17} />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex flex-1 flex-col overflow-y-auto px-4 py-5">
          <p className="mb-2 px-1 text-[10px] font-bold uppercase tracking-widest text-slate-600">Menu</p>

          {[
            { to:'/', label:'Home', icon: Home, end: true },
            { to:'/projects', label:'Project Portfolio', icon: FolderOpen },
            { to:'/about', label:'About Us', icon: Info },
            { to:'/contact', label:'Contact', icon: Phone },
          ].map(({ to, label, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end} onClick={onClose}
              className={({ isActive }) => cn(
                'flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13.5px] font-medium transition mb-1',
                isActive ? 'border border-amber-500/20 bg-amber-500/10 text-amber-400' : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              )}>
              <Icon size={15} /> {label}
            </NavLink>
          ))}

          {/* Services accordion */}
          <button onClick={() => setServOpen(p => !p)}
            className="mt-1 flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-[13.5px] font-medium text-slate-400 transition hover:bg-slate-800 hover:text-white">
            <span className="flex items-center gap-3"><Briefcase size={15} /> Services</span>
            <ChevronDown size={13} className={cn('transition-transform duration-200', servOpen && 'rotate-180')} />
          </button>

          {servOpen && (
            <div className="ml-4 mt-1 flex flex-col gap-0.5 border-l border-slate-800 pl-3">
              <p className="py-1.5 text-[10px] font-bold uppercase tracking-widest text-slate-600">Architecture</p>
              {ARCH.map(({ to, label }) => (
                <NavLink key={to} to={to} onClick={onClose}
                  className={({ isActive }) => cn('rounded-lg px-2 py-2 text-xs font-medium transition',
                    isActive ? 'text-amber-400' : 'text-slate-500 hover:text-white')}>
                  {label}
                </NavLink>
              ))}
              <p className="py-1.5 text-[10px] font-bold uppercase tracking-widest text-slate-600">Digital</p>
              {DIGITAL.map(({ to, label }) => (
                <NavLink key={to} to={to} onClick={onClose}
                  className={({ isActive }) => cn('rounded-lg px-2 py-2 text-xs font-medium transition',
                    isActive ? 'text-sky-400' : 'text-slate-500 hover:text-white')}>
                  {label}
                </NavLink>
              ))}
            </div>
          )}
        </nav>

        {/* Footer */}
        <div className="flex flex-col gap-3 border-t border-slate-800 px-4 py-4">
          <a href="tel:+923007378028"
            className="flex items-center justify-center gap-2 rounded-xl bg-amber-500 py-2.5 text-sm font-semibold text-white transition hover:bg-amber-600">
            <Phone size={14} strokeWidth={2.5} /> Call: 0300 7378028
          </a>
          <div className="rounded-xl bg-slate-800/50 px-3.5 py-3 text-[12px] text-slate-500">
            <div className="mb-2 flex items-start gap-2">
              <MapPin size={11} className="mt-0.5 shrink-0 text-amber-500" />
              <span>Nadeem Arcade Builder, near Multan Road, Abdullahkeem</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock size={11} className="shrink-0 text-amber-500" />
              <span>Mon–Sat: 9am – 8pm</span>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
