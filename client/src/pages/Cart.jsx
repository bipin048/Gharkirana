import { Link, useNavigate } from 'react-router-dom';
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useCustomerAuth } from '../context/CustomerAuthContext';
import PageHeader from '../components/PageHeader';
import EmptyState from '../components/EmptyState';
import { formatPrice } from '../data/constants';

const Cart = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useCustomerAuth();
  const { items, updateQuantity, removeFromCart, subtotal, deliveryCharge, total } = useCart();

  const goToCheckout = () => {
    if (!isAuthenticated) {
      navigate('/login?redirect=/checkout');
      return;
    }
    navigate('/checkout');
  };

  if (items.length === 0) {
    return (
      <div className="page-container py-8">
        <EmptyState
          title="Your cart is empty"
          description="Add some groceries to get started"
          actionLabel="Continue Shopping"
          actionLink="/products"
        />
      </div>
    );
  }

  return (
    <div className="page-container py-8 md:py-10">
      <PageHeader
        eyebrow="Shopping"
        title="Your Cart"
        subtitle={`${items.length} item${items.length > 1 ? 's' : ''} in your cart`}
      />

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          {items.map((item) => (
            <div key={item._id} className="card flex gap-4 !p-4 md:!p-5">
              <img src={item.image} alt={item.name} className="h-24 w-24 rounded-xl object-cover ring-1 ring-slate-200 md:h-28 md:w-28" />
              <div className="flex flex-1 flex-col sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="font-semibold text-slate-900">{item.name}</h3>
                  <p className="text-sm text-slate-500">{item.unit}</p>
                  <p className="mt-2 text-lg font-bold text-brand-green">
                    {formatPrice(item.price * item.quantity)}
                  </p>
                </div>
                <div className="mt-4 flex items-center gap-4 sm:mt-0">
                  <div className="qty-control">
                    <button onClick={() => updateQuantity(item._id, item.quantity - 1)} className="qty-btn">
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="min-w-[2rem] text-center font-semibold">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item._id, item.quantity + 1)} className="qty-btn">
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                  <button
                    onClick={() => removeFromCart(item._id)}
                    className="rounded-xl p-2.5 text-brand-red transition-colors hover:bg-brand-red-light"
                  >
                    <Trash2 className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="card sticky top-24 h-fit !p-6">
          <h2 className="text-lg font-bold text-slate-900">Order Summary</h2>
          <div className="mt-5 space-y-3 text-sm">
            <div className="flex justify-between text-slate-600">
              <span>Subtotal</span>
              <span className="font-semibold text-slate-900">{formatPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between text-brand-blue">
              <span>Delivery Charge</span>
              <span className="font-semibold">{deliveryCharge === 0 ? 'FREE' : formatPrice(deliveryCharge)}</span>
            </div>
            {subtotal < 2000 && subtotal > 0 && (
              <p className="rounded-lg bg-brand-blue-light px-3 py-2 text-xs text-brand-blue">
                Free delivery on orders above Rs. 2,000
              </p>
            )}
            <div className="divider !my-4" />
            <div className="flex justify-between text-lg font-bold">
              <span className="text-slate-900">Grand Total</span>
              <span className="text-brand-green">{formatPrice(total)}</span>
            </div>
          </div>
          <button onClick={goToCheckout} className="btn-primary mt-6 w-full">
            Proceed to Checkout <ArrowRight className="h-4 w-4" />
          </button>
          <Link to="/products" className="btn-secondary mt-3 w-full">
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Cart;
