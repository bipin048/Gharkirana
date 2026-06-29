import { useEffect, useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { Lock, Mail, Store, Shield } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { getErrorMessage } from '../services/api';

const AdminLogin = () => {
  const { login, isAuthenticated, loading } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!loading && isAuthenticated) {
      navigate('/admin/dashboard', { replace: true });
    }
  }, [isAuthenticated, loading, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.email.trim() || !form.password) {
      toast.error('Please enter email and password');
      return;
    }

    setSubmitting(true);
    try {
      await login(form.email.trim(), form.password);
      toast.success('Login successful!');
      navigate('/admin/dashboard', { replace: true });
    } catch (err) {
      toast.error(getErrorMessage(err, 'Login failed'));
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return null;
  if (isAuthenticated) return <Navigate to="/admin/dashboard" replace />;

  return (
    <div className="flex min-h-screen">
      <div className="hidden w-1/2 flex-col justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-brand-green-dark p-12 lg:flex">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-green text-white shadow-glow">
          <Store className="h-7 w-7" />
        </div>
        <h1 className="mt-8 text-3xl font-bold text-white">GharKirana Admin</h1>
        <p className="mt-4 max-w-md leading-relaxed text-slate-400">
          Manage products, track orders, and run your grocery store from one powerful dashboard.
        </p>
        <div className="mt-10 flex items-center gap-2 text-sm text-slate-500">
          <Shield className="h-4 w-4 text-brand-green" />
          Secure admin access only
        </div>
      </div>

      <div className="flex flex-1 items-center justify-center bg-surface-muted px-4">
        <div className="auth-panel w-full max-w-md">
          <div className="text-center lg:text-left">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-brand-green text-white lg:mx-0">
              <Store className="h-6 w-6" />
            </div>
            <h2 className="mt-4 text-2xl font-bold text-slate-900">Sign In</h2>
            <p className="mt-1 text-sm text-slate-500">Access your admin dashboard</p>
          </div>

          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            <div>
              <label className="form-label">Email</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="input-field pl-10"
                  placeholder="admin@gharkirana.com"
                  autoComplete="email"
                  required
                />
              </div>
            </div>
            <div>
              <label className="form-label">Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="password"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  className="input-field pl-10"
                  placeholder="Enter password"
                  autoComplete="current-password"
                  required
                />
              </div>
            </div>
            <button type="submit" disabled={submitting} className="btn-primary w-full">
              {submitting ? 'Signing in...' : 'Sign In'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
