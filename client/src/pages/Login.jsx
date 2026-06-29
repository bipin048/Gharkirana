import { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Lock, Mail, User, Store } from 'lucide-react';
import toast from 'react-hot-toast';
import { useCustomerAuth } from '../context/CustomerAuthContext';
import { getErrorMessage } from '../services/api';

const Login = () => {
  const { login, isAuthenticated, loading } = useCustomerAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirect = searchParams.get('redirect') || '/';
  const [form, setForm] = useState({ email: '', password: '' });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!loading && isAuthenticated) {
      navigate(redirect, { replace: true });
    }
  }, [isAuthenticated, loading, navigate, redirect]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.email || !form.password) {
      toast.error('Please enter email and password');
      return;
    }

    setSubmitting(true);
    try {
      await login(form.email.trim(), form.password);
      toast.success('Login successful!');
      navigate(redirect, { replace: true });
    } catch (err) {
      toast.error(getErrorMessage(err, 'Login failed'));
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return null;

  return (
    <div className="auth-shell bg-mesh-auth">
      <div className="absolute -left-20 top-20 h-64 w-64 rounded-full bg-brand-green/10 blur-3xl" />
      <div className="absolute -right-10 bottom-10 h-48 w-48 rounded-full bg-brand-blue/10 blur-3xl" />

      <div className="relative grid w-full max-w-4xl gap-8 lg:grid-cols-2">
        <div className="hidden flex-col justify-center lg:flex">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-green text-white shadow-glow">
            <Store className="h-7 w-7" />
          </div>
          <h2 className="mt-6 text-3xl font-bold tracking-tight text-slate-900">
            Welcome back to GharKirana
          </h2>
          <p className="mt-3 leading-relaxed text-slate-600">
            Sign in to order fresh groceries. Fast delivery and trusted local service.
          </p>
        </div>

        <div className="auth-panel">
          <div className="text-center lg:text-left">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-brand-green-light lg:mx-0">
              <User className="h-6 w-6 text-brand-green" />
            </div>
            <h1 className="mt-4 text-2xl font-bold text-slate-900">Customer Login</h1>
            <p className="mt-1 text-sm text-slate-500">You must sign in before placing an order</p>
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
                  placeholder="your@email.com"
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
                  required
                />
              </div>
            </div>
            <button type="submit" disabled={submitting} className="btn-primary w-full">
              {submitting ? 'Signing in...' : 'Login'}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-500 lg:text-left">
            Don&apos;t have an account?{' '}
            <Link to={`/register?redirect=${encodeURIComponent(redirect)}`} className="font-semibold text-brand-green hover:underline">
              Create one
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
