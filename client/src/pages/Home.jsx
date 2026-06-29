import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Truck, ShoppingCart, Wallet, Shield, ArrowRight, Sparkles, Package, Leaf } from 'lucide-react';
import { categoryAPI, productAPI } from '../services/api';
import CategoryCard from '../components/CategoryCard';
import ProductCard from '../components/ProductCard';
import Loader from '../components/Loader';
import { WHY_CHOOSE, formatPrice } from '../data/constants';

const Home = () => {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [featured, setFeatured] = useState([]);
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [catRes, featRes, pkgRes] = await Promise.all([
          categoryAPI.getAll(),
          productAPI.getFeatured(),
          productAPI.getPackages(),
        ]);
        setCategories(catRes.data.filter((c) => c.slug !== 'monthly-packages'));
        setFeatured(featRes.data);
        setPackages(pkgRes.data.slice(0, 3));
      } catch {
        setCategories([]);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  if (loading) return <Loader className="min-h-[60vh]" size="lg" />;

  return (
    <div className="bg-brand-green-light">
      {/* Hero */}
      <section className="relative overflow-hidden bg-home-hero">
        <div className="absolute -right-20 top-10 h-80 w-80 rounded-full bg-brand-green/20 blur-3xl" />
        <div className="absolute -left-10 bottom-0 h-72 w-72 rounded-full bg-emerald-400/20 blur-3xl" />
        <div className="absolute right-1/3 top-1/2 h-48 w-48 rounded-full bg-brand-green-dark/10 blur-2xl" />

        <div className="page-container relative py-16 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="animate-slide-up">
              <span className="inline-flex items-center rounded-full border border-brand-green/30 bg-white/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-green-dark backdrop-blur-sm">
                <Leaf className="mr-1.5 h-3.5 w-3.5" />
                Your trusted neighborhood grocery
              </span>
              <h1 className="mt-5 text-4xl font-extrabold leading-[1.1] tracking-tight text-brand-green-dark md:text-5xl lg:text-6xl">
                Your Neighborhood{' '}
                <span className="text-brand-green">Grocery Store</span>
              </h1>
              <p className="mt-6 max-w-lg text-lg leading-relaxed text-emerald-800/80">
                Fresh groceries, daily essentials, and monthly ration packs — fast local delivery you can trust.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/products" className="btn-primary shadow-glow">
                  Shop Now <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/packages" className="inline-flex items-center justify-center gap-2 rounded-2xl border-2 border-brand-green bg-white/80 px-6 py-3 text-sm font-semibold text-brand-green backdrop-blur-sm transition-all hover:bg-brand-green hover:text-white">
                  Monthly Packages
                </Link>
              </div>

              <div className="mt-10 grid grid-cols-3 gap-4 rounded-2xl border border-brand-green/20 bg-white/60 p-5 backdrop-blur-sm">
                {[
                  { value: '30+', label: 'Products' },
                  { value: 'COD', label: 'Payment' },
                  { value: 'Free', label: 'Delivery 2K+' },
                ].map((stat) => (
                  <div key={stat.label} className="text-center sm:text-left">
                    <p className="text-xl font-bold text-brand-green md:text-2xl">{stat.value}</p>
                    <p className="text-xs text-emerald-700/70 md:text-sm">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <form onSubmit={handleSearch} className="animate-slide-up lg:justify-self-end">
              <div className="max-w-md rounded-3xl border border-brand-green/20 bg-white p-8 shadow-glow">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-green text-white">
                  <Search className="h-5 w-5" />
                </div>
                <h2 className="mt-4 text-lg font-bold text-brand-green-dark">Quick Search</h2>
                <p className="mt-1 text-sm text-emerald-700/70">Find rice, dal, oil, snacks and more</p>
                <div className="relative mt-5">
                  <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-brand-green/50" />
                  <input
                    type="text"
                    placeholder="Search products..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="input-field border-brand-green/20 py-4 pl-12 text-base focus:border-brand-green"
                  />
                </div>
                <button type="submit" className="btn-primary mt-4 w-full">
                  Search Products
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="page-section page-container">
        <div className="flex items-end justify-between gap-4">
          <div>
            <span className="section-eyebrow">Categories</span>
            <h2 className="section-title mt-3 text-brand-green-dark">Shop by Category</h2>
            <p className="section-subtitle text-emerald-700/70">Find what you need in seconds</p>
          </div>
          <Link to="/products" className="hidden items-center gap-1 rounded-xl bg-brand-green px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-green-dark sm:flex">
            View all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
          {categories.map((cat) => (
            <CategoryCard key={cat._id} category={cat} />
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="page-section bg-gradient-to-b from-emerald-50 to-brand-green-light">
        <div className="page-container">
          <div className="flex items-end justify-between gap-4">
            <div>
              <span className="section-eyebrow">Popular</span>
              <h2 className="section-title mt-3 text-brand-green-dark">Featured Products</h2>
              <p className="section-subtitle text-emerald-700/70">Items our customers love most</p>
            </div>
            <Link to="/products" className="hidden items-center gap-1 text-sm font-semibold text-brand-green hover:text-brand-green-dark sm:flex">
              View all <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {featured.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Monthly Packages */}
      <section className="page-section page-container">
        <div className="rounded-3xl border border-brand-green/15 bg-white/70 p-8 backdrop-blur-sm md:p-12">
          <div className="text-center">
            <span className="section-eyebrow">Save More</span>
            <h2 className="section-title mx-auto mt-3 text-brand-green-dark">Monthly Ration Packages</h2>
            <p className="section-subtitle mx-auto text-emerald-700/70">Order your monthly ration packs with ease</p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {packages.map((pkg) => (
              <div key={pkg._id} className="card-interactive group flex flex-col overflow-hidden !p-0 ring-1 ring-brand-green/10">
                <div className="relative overflow-hidden">
                  <img src={pkg.image} alt={pkg.name} className="h-44 w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-green-dark/40 to-transparent" />
                  <div className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-xl bg-brand-green text-white shadow-lg">
                    <Package className="h-5 w-5" />
                  </div>
                </div>
                <div className="flex flex-1 flex-col bg-white p-5">
                  <h3 className="text-lg font-bold text-brand-green-dark">{pkg.name}</h3>
                  <p className="mt-2 line-clamp-2 text-sm text-emerald-700/70">{pkg.description}</p>
                  <p className="mt-4 text-2xl font-bold text-brand-green">{formatPrice(pkg.price)}</p>
                  <Link to="/packages" className="btn-primary mt-auto pt-5">
                    View Package
                  </Link>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link to="/packages" className="inline-flex items-center justify-center gap-2 rounded-2xl border-2 border-brand-green bg-brand-green-light px-6 py-3 text-sm font-semibold text-brand-green transition-all hover:bg-brand-green hover:text-white">
              View All Packages
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-green via-emerald-600 to-brand-green-dark py-16 text-white lg:py-20">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />
        <div className="absolute -left-20 top-0 h-64 w-64 rounded-full bg-emerald-400/20 blur-3xl" />
        <div className="absolute -right-20 bottom-0 h-64 w-64 rounded-full bg-emerald-300/10 blur-3xl" />
        <div className="page-container relative">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Why Choose GharKirana?</h2>
            <p className="mx-auto mt-3 max-w-xl text-emerald-100">Trusted local service with modern convenience</p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE.map((item) => {
              const icons = { Truck, ShoppingCart, Wallet, Shield };
              const Icon = icons[item.icon];
              return (
                <div key={item.title} className="rounded-2xl border border-white/15 bg-white/10 p-6 backdrop-blur-sm transition-transform hover:-translate-y-1 hover:bg-white/15">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/25">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 font-semibold">{item.title}</h3>
                  <p className="mt-1 text-sm text-emerald-200">{item.tagline}</p>
                  <p className="mt-2 text-sm text-emerald-100/80">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
