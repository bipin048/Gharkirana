import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Search, ShoppingCart, Menu, X, User, LogOut, Store } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useCustomerAuth } from '../context/CustomerAuthContext';
import { NAV_LINKS } from '../data/constants';
import CartDrawer from './CartDrawer';

const Header = () => {
  const { cartCount } = useCart();
  const { customer, isAuthenticated, logout } = useCustomerAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
      setMobileOpen(false);
    }
  };

  return (
    <>
      <header className="glass-header sticky top-0 z-40 shadow-header">
        <div className="page-container">
          <div className="flex h-[4.25rem] items-center justify-between gap-4">
            <Link to="/" className="group flex shrink-0 items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-green to-brand-green-dark text-white shadow-glow transition-transform group-hover:scale-105">
                <Store className="h-5 w-5" />
              </div>
              <div className="hidden sm:block">
                <span className="block text-lg font-bold tracking-tight text-slate-900">GharKirana</span>
                <span className="block text-[10px] font-medium uppercase tracking-widest text-brand-green">Fresh & Local</span>
              </div>
            </Link>

            <form onSubmit={handleSearch} className="hidden max-w-md flex-1 md:flex">
              <div className="relative w-full">
                <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search rice, dal, oil, snacks..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="input-field py-2.5 pl-10 text-sm"
                />
              </div>
            </form>

            <nav className="hidden items-center gap-1 lg:flex">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    `rounded-xl px-3.5 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-brand-green-light text-brand-green'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>

            <div className="flex items-center gap-1.5">
              {isAuthenticated ? (
                <div className="hidden items-center gap-2 sm:flex">
                  <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5">
                    <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand-green text-xs font-bold text-white">
                      {customer?.name?.charAt(0)?.toUpperCase()}
                    </div>
                    <span className="max-w-[100px] truncate text-sm font-medium text-slate-700">{customer?.name}</span>
                  </div>
                  <button onClick={logout} className="btn-ghost text-brand-red hover:bg-brand-red-light hover:text-brand-red">
                    <LogOut className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <Link to="/login" className="btn-primary hidden !py-2.5 !px-4 sm:inline-flex">
                  <User className="h-4 w-4" /> Login
                </Link>
              )}

              <button
                onClick={() => setMobileOpen(true)}
                className="rounded-xl p-2.5 text-slate-600 transition-colors hover:bg-slate-100 md:hidden"
                aria-label="Search"
              >
                <Search className="h-5 w-5" />
              </button>

              <button
                onClick={() => setCartOpen(true)}
                className="relative rounded-xl p-2.5 text-slate-600 transition-colors hover:bg-slate-100"
                aria-label="Cart"
              >
                <ShoppingCart className="h-5 w-5" />
                {cartCount > 0 && (
                  <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-brand-green px-1 text-[10px] font-bold text-white ring-2 ring-white">
                    {cartCount}
                  </span>
                )}
              </button>

              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="rounded-xl p-2.5 text-slate-600 transition-colors hover:bg-slate-100 lg:hidden"
                aria-label="Menu"
              >
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>

          {mobileOpen && (
            <div className="animate-fade-in border-t border-slate-100 py-4 lg:hidden">
              <form onSubmit={handleSearch} className="mb-4">
                <div className="relative">
                  <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search products..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="input-field pl-10"
                  />
                </div>
              </form>
              <nav className="flex flex-col gap-1">
                {isAuthenticated ? (
                  <>
                    <div className="mb-2 flex items-center gap-3 rounded-xl bg-slate-50 px-4 py-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-green text-sm font-bold text-white">
                        {customer?.name?.charAt(0)?.toUpperCase()}
                      </div>
                      <span className="text-sm font-medium text-slate-700">Hi, {customer?.name}</span>
                    </div>
                    <button
                      onClick={() => { logout(); setMobileOpen(false); }}
                      className="rounded-xl px-4 py-3 text-left text-sm font-medium text-brand-red hover:bg-brand-red-light"
                    >
                      Logout
                    </button>
                  </>
                ) : (
                  <Link
                    to="/login"
                    onClick={() => setMobileOpen(false)}
                    className="btn-primary mb-2 w-full"
                  >
                    <User className="h-4 w-4" /> Login
                  </Link>
                )}
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-xl px-4 py-3 text-sm font-medium text-slate-700 hover:bg-brand-green-light hover:text-brand-green"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>
          )}
        </div>
      </header>
      <CartDrawer isOpen={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
};

export default Header;
