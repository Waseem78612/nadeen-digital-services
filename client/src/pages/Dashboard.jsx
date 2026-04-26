import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { User, LogOut, Shield, MonitorSmartphone, Mail } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext.jsx';
import { tw, cn } from '../utils/cn.js';

const InfoRow = ({ label, value }) => (
  <div className="flex items-center justify-between rounded-xl bg-slate-800/50 px-4 py-3">
    <span className="text-sm text-slate-400">{label}</span>
    <span className="text-sm font-semibold text-white">{value}</span>
  </div>
);

const ActionBtn = ({ icon: Icon, iconBg, iconColor, title, subtitle, onClick, to, danger }) => {
  const base = cn(
    'flex w-full items-center gap-3.5 rounded-xl p-4 text-left transition-all duration-150',
    danger ? 'border border-red-500/20 bg-red-500/5 hover:bg-red-500/10' : 'bg-slate-800/40 hover:bg-slate-800'
  );
  const inner = (
    <>
      <div className={cn('flex h-10 w-10 shrink-0 items-center justify-center rounded-xl', iconBg)}>
        <Icon size={18} className={iconColor} strokeWidth={1.8} />
      </div>
      <div className="min-w-0">
        <p className={cn('text-sm font-semibold', danger ? 'text-red-400' : 'text-white')}>{title}</p>
        <p className="text-xs text-slate-500">{subtitle}</p>
      </div>
    </>
  );
  return to ? <Link to={to} className={base}>{inner}</Link> : <button onClick={onClick} className={base}>{inner}</button>;
};

export default function Dashboard() {
  const { user, logout, logoutAll, isAdmin } = useAuth();
  const handleLogout    = async () => { await logout();    toast.success('Logged out.'); };
  const handleLogoutAll = async () => { await logoutAll(); toast.success('Signed out from all devices.'); };

  return (
    <>
      <Helmet><title>Dashboard | Nadeem Digital Services</title></Helmet>
      <div className="mx-auto max-w-xl px-4 py-12 sm:px-6">
        <h1 className={`${tw.h2} mb-8`}>My Account</h1>

        <div className="mb-4 rounded-2xl border border-slate-800 bg-slate-900 p-6">
          <div className="mb-5 flex items-center gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-sky-500/10">
              <User size={26} className="text-sky-400" strokeWidth={1.6} />
            </div>
            <div className="min-w-0 flex-1">
              <h2 className="font-display truncate text-lg font-bold text-white">{user?.name}</h2>
              <p className="flex items-center gap-1.5 truncate text-sm text-slate-400">
                <Mail size={12} strokeWidth={1.8} /> {user?.email}
              </p>
            </div>
            {isAdmin && (
              <span className={cn(tw.badge, 'shrink-0 border border-amber-500/25 bg-amber-500/10 text-amber-400')}>
                <Shield size={11} strokeWidth={2} /> Admin
              </span>
            )}
          </div>
          <div className="flex flex-col gap-2">
            <InfoRow label="Account Role"  value={user?.role === 'admin' ? 'Administrator' : 'User'} />
            <InfoRow label="Member Since"  value={user?.createdAt ? new Date(user.createdAt).toLocaleDateString('en-PK', { year:'numeric', month:'long', day:'numeric' }) : '—'} />
            <InfoRow label="Status"        value="Active ✓" />
          </div>
        </div>

        <div className="mb-4 rounded-2xl border border-slate-800 bg-slate-900 p-6">
          <p className="mb-4 text-[10px] font-bold uppercase tracking-widest text-slate-600">Session</p>
          <div className="flex flex-col gap-2">
            <ActionBtn onClick={handleLogoutAll} icon={MonitorSmartphone} iconBg="bg-amber-500/10" iconColor="text-amber-400" title="Logout All Devices" subtitle="Sign out from every active session" />
            <ActionBtn onClick={handleLogout}    icon={LogOut}            iconBg="bg-red-500/10"   iconColor="text-red-400"   title="Sign Out"          subtitle="Log out of this session" danger />
          </div>
        </div>

        <div className="mb-4 rounded-2xl border border-slate-800 bg-slate-900 p-6">
          <p className="mb-4 text-[10px] font-bold uppercase tracking-widest text-slate-600">Quick Links</p>
          <div className="grid grid-cols-2 gap-2">
            {[{ to:'/services', label:'Our Services', icon:'⚡' },{ to:'/contact', label:'Contact Us', icon:'📞' },{ to:'/about', label:'About Us', icon:'🏢' },{ to:'/home', label:'Home', icon:'🏠' }].map(({ to, label, icon }) => (
              <Link key={to} to={to} className="flex items-center gap-2.5 rounded-xl bg-slate-800/40 px-3.5 py-3 text-sm font-medium text-slate-300 transition hover:bg-slate-800">
                <span className="text-base">{icon}</span> {label}
              </Link>
            ))}
          </div>
        </div>

        {isAdmin && (
          <div className="flex items-center justify-between gap-4 rounded-2xl border border-amber-500/20 bg-amber-500/5 p-5">
            <div className="flex items-center gap-3">
              <Shield size={22} className="shrink-0 text-amber-400" strokeWidth={1.7} />
              <div>
                <p className="text-sm font-semibold text-white">Admin Panel</p>
                <p className="text-xs text-slate-400">Manage users and permissions</p>
              </div>
            </div>
            <Link to="/admin" className="shrink-0 rounded-xl bg-amber-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-amber-600">Open Panel</Link>
          </div>
        )}
      </div>
    </>
  );
}
