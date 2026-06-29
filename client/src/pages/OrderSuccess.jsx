import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CheckCircle, Package, ArrowRight } from 'lucide-react';
import { orderAPI } from '../services/api';
import Loader from '../components/Loader';
import { formatPrice } from '../data/constants';

const OrderSuccess = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    orderAPI.getById(id)
      .then(({ data }) => setOrder(data))
      .catch(() => setOrder(null))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Loader className="min-h-[60vh]" size="lg" />;

  return (
    <div className="page-container py-12 md:py-16">
      <div className="mx-auto max-w-xl text-center animate-slide-up">
        <div className="relative mx-auto mb-6 inline-flex">
          <div className="absolute inset-0 rounded-full bg-brand-green/20 blur-xl" />
          <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-brand-green text-white shadow-glow">
            <CheckCircle className="h-10 w-10" />
          </div>
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">Order Placed!</h1>
            <p className="mt-3 text-slate-500">Thank you! We will deliver your order soon.</p>

        {order && (
          <div className="card mt-8 text-left !p-6">
            <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-green-light">
                <Package className="h-5 w-5 text-brand-green" />
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-slate-400">Order ID</p>
                <p className="font-mono text-sm font-bold text-brand-green">{order._id}</p>
              </div>
            </div>
            <div className="mt-4 space-y-3 text-sm">
              {[
                { label: 'Customer', value: order.customerName },
                { label: 'Phone', value: order.phone },
                { label: 'Payment', value: order.paymentMethod === 'COD' ? 'Cash on Delivery' : 'QR Payment' },
                { label: 'Total', value: formatPrice(order.total), highlight: true },
              ].map((row) => (
                <div key={row.label} className="flex justify-between">
                  <span className="text-slate-500">{row.label}</span>
                  <span className={`font-medium ${row.highlight ? 'text-brand-green font-bold' : 'text-slate-900'}`}>
                    {row.value}
                  </span>
                </div>
              ))}
              <div className="flex justify-between">
                <span className="text-slate-500">Status</span>
                <span className="badge-yellow">{order.orderStatus}</span>
              </div>
            </div>
            {order.items?.length > 0 && (
              <div className="divider !my-4">
                <p className="mb-3 pt-4 text-xs font-semibold uppercase tracking-wide text-slate-500">Order Items</p>
                <ul className="space-y-2">
                  {order.items.map((item, i) => (
                    <li key={i} className="flex justify-between text-sm">
                      <span className="text-slate-600">{item.name} x{item.quantity}</span>
                      <span className="font-medium text-slate-900">{formatPrice(item.price * item.quantity)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/products" className="btn-primary">
            Continue Shopping <ArrowRight className="h-4 w-4" />
          </Link>
          <Link to="/" className="btn-secondary">Back to Home</Link>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccess;
