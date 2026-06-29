import { Link } from 'react-router-dom';
import {
  Wheat, CircleDot, Droplets, Cookie, Coffee, Sparkles, Sparkle, Baby, Package,
  ShoppingBasket, ArrowUpRight,
} from 'lucide-react';

const iconMap = {
  wheat: Wheat,
  bean: CircleDot,
  droplets: Droplets,
  cookie: Cookie,
  coffee: Coffee,
  sparkles: Sparkles,
  'spray-can': Sparkle,
  baby: Baby,
  package: Package,
  'shopping-basket': ShoppingBasket,
};

const colorMap = {
  green: 'from-emerald-500/10 to-emerald-600/5 text-brand-green ring-emerald-500/20',
  yellow: 'from-amber-500/10 to-amber-600/5 text-amber-600 ring-amber-500/20',
  red: 'from-red-500/10 to-red-600/5 text-brand-red ring-red-500/20',
  blue: 'from-blue-500/10 to-blue-600/5 text-brand-blue ring-blue-500/20',
};

const CategoryCard = ({ category }) => {
  const Icon = iconMap[category.icon] || ShoppingBasket;
  const colorClass = colorMap[category.color] || colorMap.green;

  return (
    <Link
      to={`/products?category=${encodeURIComponent(category.name)}`}
      className="card-interactive group relative flex flex-col items-center !p-5 text-center"
    >
      <div className={`mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ring-1 ${colorClass} transition-transform duration-300 group-hover:scale-110`}>
        <Icon className="h-7 w-7" />
      </div>
      <h3 className="text-sm font-semibold text-slate-800 md:text-base">{category.name}</h3>
      <ArrowUpRight className="mt-2 h-4 w-4 text-slate-300 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand-green" />
    </Link>
  );
};

export default CategoryCard;
