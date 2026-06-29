import { Heart, Users, MapPin, Clock, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';

const values = [
  {
    icon: Heart,
    title: 'Our Mission',
    color: 'from-emerald-500/10 to-emerald-600/5 text-brand-green ring-emerald-500/20',
    text: 'To make grocery shopping simple and accessible for every family in Nepal. Whether you need daily items or a full monthly ration, GharKirana delivers with quality and care.',
  },
  {
    icon: Users,
    title: 'Who We Serve',
    color: 'from-blue-500/10 to-blue-600/5 text-brand-blue ring-blue-500/20',
    text: 'Students, working professionals, families, and offices — anyone who wants fresh groceries without the hassle of visiting the market.',
  },
  {
    icon: MapPin,
    title: 'Local Delivery',
    color: 'from-amber-500/10 to-amber-600/5 text-amber-600 ring-amber-500/20',
    text: 'We operate as a local grocery service, delivering within your area quickly. Our team knows your neighborhood and ensures your order reaches you fresh.',
  },
  {
    icon: Clock,
    title: 'Easy & Fast',
    color: 'from-red-500/10 to-red-600/5 text-brand-red ring-red-500/20',
    text: 'Order online in minutes, pay with Cash on Delivery or QR, and receive your groceries at your preferred time. Simple, friendly service.',
  },
];

const About = () => {
  return (
    <div>
      <div className="border-b border-slate-100 bg-white">
        <div className="page-container py-12 md:py-16">
          <PageHeader
            eyebrow="About Us"
            title="About GharKirana"
            subtitle="Your neighborhood grocery store, now online — fresh groceries and monthly ration packs delivered to your door."
          />
        </div>
      </div>

      <div className="page-container page-section">
        <div className="grid gap-6 md:grid-cols-2">
          {values.map((item) => (
            <div key={item.title} className="card-interactive group">
              <div className={`mb-5 inline-flex rounded-2xl bg-gradient-to-br p-4 ring-1 ${item.color}`}>
                <item.icon className="h-7 w-7" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">{item.title}</h3>
              <p className="mt-3 leading-relaxed text-slate-600">{item.text}</p>
            </div>
          ))}
        </div>

        <div className="relative mt-16 overflow-hidden rounded-3xl bg-gradient-to-br from-brand-green via-emerald-600 to-brand-green-dark p-8 text-center text-white md:p-12">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />
          <div className="relative">
            <h2 className="text-2xl font-bold md:text-3xl">Ready to order?</h2>
            <p className="mx-auto mt-3 max-w-md text-emerald-100">Start shopping or explore our monthly packages</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link to="/products" className="inline-flex items-center gap-2 rounded-2xl bg-white px-6 py-3 text-sm font-semibold text-brand-green shadow-lg transition-transform hover:-translate-y-0.5">
                Shop Now <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/packages" className="inline-flex items-center gap-2 rounded-2xl border border-white/30 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10">
                View Packages
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
