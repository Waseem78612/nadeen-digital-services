import { useState, useEffect, useCallback } from 'react';
import { Helmet } from 'react-helmet-async';
import { Users, Shield, ToggleLeft, ToggleRight, RefreshCw, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext.jsx';
import { tw, cn } from '../utils/cn.js';

const StatCard = ({ label, value, color }) => (
  <div className="rounded-2xl border border-slate-200 bg-white p-5 text-center">
    <div className={cn('font-display text-3xl font-extrabold', color)}>{value}</div>
    <div className="mt-1 text-xs text-slate-400">{label}</div>
  </div>
);

export default function AdminPanel() {
  const { authFetch } = useAuth();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toggling, setToggling] = useState(null);

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    try {
      const res = await authFetch('/api/auth/users');
      const data = await res.json();
      if (data.success) setUsers(data.data);
      else toast.error('Failed to load users.');
    } catch { toast.error('Failed to load users.'); }
    finally { setLoading(false); }
  }, [authFetch]);

  useEffect(() => { fetchUsers(); }, [fetchUsers]);

  const handleToggle = async id => {
    setToggling(id);
    try {
      const res  = await authFetch(`/api/auth/users/${id}/toggle-active`, { method:'PATCH' });
      const data = await res.json();
      if (data.success) { setUsers(prev => prev.map(u => u._id === id ? { ...u, isActive: data.data.isActive } : u)); toast.success(data.message); }
      else toast.error(data.message);
    } catch { toast.error('Action failed.'); }
    finally { setToggling(null); }
  };

  const stats = [
    { label:'Total Users', value: users.length,                               color:'text-sky-500' },
    { label:'Active',      value: users.filter(u => u.isActive).length,       color:'text-emerald-500' },
    { label:'Inactive',    value: users.filter(u => !u.isActive).length,      color:'text-red-500' },
    { label:'Admins',      value: users.filter(u => u.role==='admin').length,  color:'text-amber-500' },
  ];

  return (
    <>
      <Helmet><title>Admin Panel | Nadeem Digital Services</title></Helmet>
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-100">
              <Shield size={20} className="text-amber-600" />
            </div>
            <div>
              <h1 className={tw.h2}>Admin Panel</h1>
              <p className="text-sm text-slate-500">Manage users and permissions</p>
            </div>
          </div>
          <button onClick={fetchUsers} className={tw.btnGhost}>
            <RefreshCw size={14} /> Refresh
          </button>
        </div>

        <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {stats.map(s => <StatCard key={s.label} {...s} />)}
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
          <div className="flex items-center gap-2 border-b border-slate-100 px-5 py-4">
            <Users size={15} className="text-slate-400" />
            <span className="font-display text-sm font-semibold text-slate-900">All Users</span>
          </div>
          {loading ? (
            <div className="flex items-center justify-center py-16">
              <Loader2 size={28} className="animate-spin text-sky-500" />
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-50">
                    {['Name','Email','Role','Status','Joined','Action'].map(h => (
                      <th key={h} className="px-4 py-3 text-left text-[11px] font-bold uppercase tracking-wider text-slate-400">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {users.length === 0 ? (
                    <tr><td colSpan={6} className="py-12 text-center text-slate-400">No users found.</td></tr>
                  ) : users.map(u => (
                    <tr key={u._id} className="border-t border-slate-100 transition hover:bg-slate-50">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2.5">
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sky-100 text-xs font-bold text-sky-600">
                            {u.name?.[0]?.toUpperCase()}
                          </div>
                          <span className="max-w-[120px] truncate font-medium text-slate-900">{u.name}</span>
                        </div>
                      </td>
                      <td className="max-w-[160px] truncate px-4 py-3 text-slate-500">{u.email}</td>
                      <td className="px-4 py-3">
                        <span className={cn(tw.badge, u.role==='admin' ? 'border border-amber-200 bg-amber-50 text-amber-600' : 'border border-sky-200 bg-sky-50 text-sky-600')}>
                          {u.role==='admin' && <Shield size={9} />} {u.role}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span className={cn(tw.badge, u.isActive ? 'border border-emerald-200 bg-emerald-50 text-emerald-600' : 'border border-red-200 bg-red-50 text-red-600')}>
                          {u.isActive ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-xs text-slate-400">{u.createdAt ? new Date(u.createdAt).toLocaleDateString('en-PK') : '—'}</td>
                      <td className="px-4 py-3">
                        <button onClick={() => handleToggle(u._id)} disabled={toggling===u._id}
                          className={cn('inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition disabled:opacity-50',
                            u.isActive ? 'border-red-200 bg-red-50 text-red-600 hover:bg-red-100'
                                       : 'border-emerald-200 bg-emerald-50 text-emerald-600 hover:bg-emerald-100')}>
                          {toggling===u._id ? <Loader2 size={11} className="animate-spin" /> : u.isActive ? <ToggleRight size={11}/> : <ToggleLeft size={11}/>}
                          {u.isActive ? 'Deactivate' : 'Activate'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
