import { Link, useNavigate } from 'react-router-dom';
import { Minus, Plus, Trash2, ShoppingBag, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useCustomerAuth } from '../context/CustomerAuthContext';
import { formatPrice } from '../data/constants';

const CartDrawer = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const { isAuthenticated } = useCustomerAuth();
  const { items, updateQuantity, removeFromCart, subtotal, deliveryCharge, total } = useCart();

  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm animate-fade-in" onClick={onClose} />
      <div className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col border-l border-slate-200 bg-white shadow-drawer animate-slide-in-right">
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <h2 className="flex items-center gap-2.5 text-lg font-bold text-slate-900">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-green-light">
              <ShoppingBag className="h-4 w-4 text-brand-green" />
            </div>
            Cart ({items.length})
          </h2>
          <button onClick={onClose} className="rounded-xl p-2 text-slate-500 transition-colors hover:bg-slate-100">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <ShoppingBag className="h-12 w-12 text-slate-300" />
              <p className="mt-4 font-medium text-slate-600">Your cart is empty</p>
              <p className="mt-1 text-sm text-slate-400">Add groceries to get started</p>
            </div>
          ) : (
            <div className="space-y-3">
              {items.map((item) => (
                <div key={item._id} className="flex gap-3 rounded-xl border border-slate-100 bg-slate-50/50 p-3">
                  <img src={item.image} alt={item.name} className="h-16 w-16 rounded-lg object-cover ring-1 ring-slate-200" />
                  <div className="flex-1">
                    <h4 className="line-clamp-1 text-sm font-semibold text-slate-900">{item.name}</h4>
                    <p className="text-xs text-slate-500">{formatPrice(item.price)} / {item.unit}</p>
                    <div className="mt-2 flex items-center justify-between">
                      <div className="qty-control !p-0.5">
                        <button onClick={() => updateQuantity(item._id, item.quantity - 1)} className="qty-btn !p-1.5">
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="min-w-[1.5rem] text-center text-xs font-semibold">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item._id, item.quantity + 1)} className="qty-btn !p-1.5">
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <button
                        onClick={() => removeFromCart(item._id)}
                        className="rounded-lg p-1.5 text-brand-red transition-colors hover:bg-brand-red-light"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-slate-100 bg-slate-50/50 p-5">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal</span>
                <span className="font-medium">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-brand-blue">
                <span>Delivery</span>
                <span className="font-medium">{deliveryCharge === 0 ? 'FREE' : formatPrice(deliveryCharge)}</span>
              </div>
              <div className="divider !my-3" />
              <div className="flex justify-between text-base font-bold text-slate-900">
                <span>Total</span>
                <span className="text-brand-green">{formatPrice(total)}</span>
              </div>
            </div>
            <Link to="/cart" onClick={onClose} className="btn-primary mt-4 w-full">
              View Cart
            </Link>
            <button
              onClick={() => {
                onClose();
                navigate(isAuthenticated ? '/checkout' : '/login?redirect=/checkout');
              }}
              className="btn-secondary mt-2 w-full"
            >
              Checkout
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default CartDrawer;
