import { Link } from 'react-router-dom';
import { Phone, MapPin, Mail, Store, ArrowUpRight } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="border-t border-slate-200 bg-slate-900 text-slate-300">
      <div className="page-container py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Link to="/" className="group inline-flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-green text-white">
                <Store className="h-5 w-5" />
              </div>
              <span className="text-xl font-bold text-white">GharKirana</span>
            </Link>
            <p className="mt-4 max-w-md leading-relaxed text-slate-400">
              Your trusted neighborhood grocery service. Fresh groceries, daily essentials, and monthly ration packs — delivered to your door.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/products" className="btn-primary !py-2 !px-4 text-xs">
                Shop Now
              </Link>
              <Link to="/packages" className="inline-flex items-center gap-1 text-sm font-medium text-brand-green hover:text-emerald-400">
                Monthly Packages <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">Quick Links</h4>
            <ul className="mt-5 space-y-3">
              {[
                { to: '/products', label: 'Products' },
                { to: '/packages', label: 'Monthly Packages' },
                { to: '/about', label: 'About Us' },
                { to: '/contact', label: 'Contact' },
              ].map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-sm text-slate-400 transition-colors hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">Contact</h4>
            <ul className="mt-5 space-y-4">
              <li className="flex items-center gap-3 text-sm">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-800">
                  <Phone className="h-4 w-4 text-brand-green" />
                </div>
                +977 9804811249
              </li>
              <li className="flex items-center gap-3 text-sm">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-800">
                  <Mail className="h-4 w-4 text-brand-green" />
                </div>
                bipinydv0048@gmail.com
              </li>
              <li className="flex items-start gap-3 text-sm">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-800">
                  <MapPin className="h-4 w-4 text-brand-green" />
                </div>
                Kathmandu, Nepal
              </li>
            </ul>
          </div>
        </div>

        <div className="divider mt-12 !border-slate-800 pt-8 text-center text-sm text-slate-500">
          <p>&copy; {new Date().getFullYear()} GharKirana. Cash on Delivery available.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
