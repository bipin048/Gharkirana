import { useEffect, useState } from 'react';
import { Package, Check, ShoppingCart } from 'lucide-react';
import { productAPI } from '../services/api';
import { useCart } from '../context/CartContext';
import PageHeader from '../components/PageHeader';
import Loader from '../components/Loader';
import { formatPrice } from '../data/constants';

const Packages = () => {
  const { addToCart } = useCart();
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    productAPI.getPackages()
      .then(({ data }) => setPackages(data))
      .catch(() => setPackages([]))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader className="min-h-[60vh]" size="lg" />;

  return (
    <div className="page-container py-8 md:py-10">
      <PageHeader
        eyebrow="Monthly Plans"
        title="Monthly Packages"
        subtitle="Order your monthly ration packs with ease — ready-made packs for every need"
        centered
      />

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {packages.map((pkg, index) => (
          <div
            key={pkg._id}
            className={`card-interactive group flex flex-col overflow-hidden !p-0 ${
              index === 1 ? 'ring-2 ring-brand-green/20 lg:-translate-y-2' : ''
            }`}
          >
            {index === 1 && (
              <div className="bg-brand-green px-4 py-1.5 text-center text-xs font-bold uppercase tracking-wider text-white">
                Most Popular
              </div>
            )}
            <div className="relative overflow-hidden">
              <img
                src={pkg.image}
                alt={pkg.name}
                className="h-52 w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute left-4 top-4 flex h-11 w-11 items-center justify-center rounded-xl bg-brand-green text-white shadow-lg">
                <Package className="h-5 w-5" />
              </div>
            </div>

            <div className="flex flex-1 flex-col p-6">
              <h3 className="text-xl font-bold text-slate-900">{pkg.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-500">{pkg.description}</p>

              <div className="mt-5 flex items-baseline gap-2">
                <span className="text-3xl font-bold text-brand-green">{formatPrice(pkg.price)}</span>
                {pkg.oldPrice && pkg.oldPrice > pkg.price && (
                  <span className="text-sm text-slate-400 line-through">{formatPrice(pkg.oldPrice)}</span>
                )}
              </div>

              <div className="mt-5 flex-1 rounded-xl bg-slate-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Included Items</p>
                <ul className="mt-3 space-y-2">
                  {pkg.packageItems?.map((item, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-slate-600">
                      <Check className="h-4 w-4 shrink-0 text-brand-green" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => addToCart(pkg, 1)}
                disabled={pkg.stock <= 0}
                className="btn-primary mt-6 w-full disabled:opacity-50"
              >
                <ShoppingCart className="h-4 w-4" />
                Add Package to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Packages;
