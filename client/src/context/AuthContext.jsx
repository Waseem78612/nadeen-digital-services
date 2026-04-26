import { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';

const AuthContext = createContext();
const API = '/api/auth';

export const AuthProvider = ({ children }) => {
  const [user,        setUser]        = useState(null);
  const [accessToken, setAccessToken] = useState(null);
  const [loading,     setLoading]     = useState(true);
  const timerRef = useRef(null);

  // ── Silent token refresh ──────────────────────────────
  const refresh = useCallback(async () => {
    try {
      const res  = await fetch(`${API}/refresh`, { method: 'POST', credentials: 'include' });
      if (!res.ok) throw new Error('Refresh failed');
      const data = await res.json();
      setAccessToken(data.accessToken);
      setUser(data.user);
      scheduleRefresh();
      return data.accessToken;
    } catch {
      setAccessToken(null);
      setUser(null);
      return null;
    }
  }, []); // eslint-disable-line

  const scheduleRefresh = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(refresh, 14 * 60 * 1000); // 14 min
  }, [refresh]);

  useEffect(() => {
    refresh().finally(() => setLoading(false));
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, []); // eslint-disable-line

  // ── authFetch: auto-attaches bearer token ─────────────
  const authFetch = useCallback(async (url, options = {}) => {
    const doReq = async t => fetch(url, {
      ...options,
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers || {}),
        ...(t ? { Authorization: `Bearer ${t}` } : {}),
      },
    });
    let res = await doReq(accessToken);
    if (res.status === 401) {
      const body = await res.clone().json().catch(() => ({}));
      if (body.code === 'TOKEN_EXPIRED') {
        const newToken = await refresh();
        if (newToken) res = await doReq(newToken);
      }
    }
    return res;
  }, [accessToken, refresh]);

  // ── Register ──────────────────────────────────────────
  const register = async ({ name, email, password }) => {
    const res  = await fetch(`${API}/register`, {
      method: 'POST', credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password }),
    });
    const data = await res.json();
    if (!data.success) throw new Error(data.message || data.errors?.[0]?.msg || 'Registration failed');
    setAccessToken(data.accessToken);
    setUser(data.user);
    scheduleRefresh();
    return data;
  };

  // ── Login ─────────────────────────────────────────────
  const login = async ({ email, password }) => {
    const res  = await fetch(`${API}/login`, {
      method: 'POST', credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    if (!data.success) throw new Error(data.message || 'Login failed');
    setAccessToken(data.accessToken);
    setUser(data.user);
    scheduleRefresh();
    return data;
  };

  // ── Logout ────────────────────────────────────────────
  const logout = async () => {
    try { await authFetch(`${API}/logout`, { method: 'POST' }); } catch { /* ignore */ }
    if (timerRef.current) clearTimeout(timerRef.current);
    setAccessToken(null);
    setUser(null);
  };

  // ── Logout All ────────────────────────────────────────
  const logoutAll = async () => {
    try { await authFetch(`${API}/logout-all`, { method: 'POST' }); } catch { /* ignore */ }
    if (timerRef.current) clearTimeout(timerRef.current);
    setAccessToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{
      user, accessToken, loading,
      isAuthenticated: !!user,
      isAdmin: user?.role === 'admin',
      register, login, logout, logoutAll, authFetch,
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be inside AuthProvider');
  return ctx;
};
