import { useEffect, useState } from 'react';
import { Package, ShoppingBag, Clock, CheckCircle, DollarSign } from 'lucide-react';
import { productAPI, orderAPI, getErrorMessage } from '../services/api';
import Loader from '../components/Loader';
import { formatPrice } from '../data/constants';
import toast from 'react-hot-toast';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [productStats, orderStats] = await Promise.all([
          productAPI.getStats(),
          orderAPI.getStats(),
        ]);
        setStats({
          totalProducts: productStats.data.total,
          ...orderStats.data,
        });
      } catch (err) {
        toast.error(getErrorMessage(err, 'Failed to load dashboard stats'));
        setStats({ totalProducts: 0, totalOrders: 0, pendingOrders: 0, completedOrders: 0, totalRevenue: 0 });
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) return <Loader className="min-h-[40vh]" />;

  const cards = [
    { label: 'Total Products', value: stats.totalProducts, icon: Package, accent: 'bg-brand-green-light text-brand-green' },
    { label: 'Total Orders', value: stats.totalOrders, icon: ShoppingBag, accent: 'bg-brand-blue-light text-brand-blue' },
    { label: 'Pending Orders', value: stats.pendingOrders, icon: Clock, accent: 'bg-brand-yellow-light text-amber-600' },
    { label: 'Completed', value: stats.completedOrders, icon: CheckCircle, accent: 'bg-emerald-50 text-emerald-600' },
    { label: 'Total Revenue', value: formatPrice(stats.totalRevenue), icon: DollarSign, accent: 'bg-violet-50 text-violet-600' },
  ];

  return (
    <div className="animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Dashboard</h1>
        <p className="mt-1 text-sm text-slate-500">Overview of your store performance</p>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {cards.map((card) => (
          <div key={card.label} className="stat-card">
            <div className={`inline-flex rounded-xl p-3 ${card.accent}`}>
              <card.icon className="h-5 w-5" />
            </div>
            <p className="mt-4 text-xs font-medium uppercase tracking-wide text-slate-400">{card.label}</p>
            <p className="mt-1 text-2xl font-bold text-slate-900">{card.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminDashboard;
