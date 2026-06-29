import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { CreditCard, Banknote, QrCode, MapPin, Truck } from 'lucide-react';
import toast from 'react-hot-toast';
import { useCart } from '../context/CartContext';
import { useCustomerAuth } from '../context/CustomerAuthContext';
import { orderAPI } from '../services/api';
import PageHeader from '../components/PageHeader';
import { DELIVERY_TIMES, PAYMENT_METHODS, formatPrice } from '../data/constants';

const Checkout = () => {
  const navigate = useNavigate();
  const { customer } = useCustomerAuth();
  const { items, subtotal, deliveryCharge, total, clearCart } = useCart();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    customerName: '',
    phone: '',
    address: '',
    landmark: '',
    deliveryTime: '',
    notes: '',
    paymentMethod: 'COD',
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (customer) {
      setForm((prev) => ({
        ...prev,
        customerName: customer.name || prev.customerName,
        phone: customer.phone || prev.phone,
      }));
    }
  }, [customer]);

  if (items.length === 0) {
    return (
      <div className="page-container py-16 text-center">
        <h2 className="text-2xl font-bold text-slate-900">Your cart is empty</h2>
        <Link to="/products" className="btn-primary mt-6">Shop Now</Link>
      </div>
    );
  }

  const validate = () => {
    const newErrors = {};
    if (!form.customerName.trim()) newErrors.customerName = 'Full name is required';
    if (!form.phone.trim()) newErrors.phone = 'Phone number is required';
    else if (!/^[0-9]{10}$/.test(form.phone.replace(/\s/g, ''))) {
      newErrors.phone = 'Enter a valid 10-digit phone number';
    }
    if (!form.address.trim()) newErrors.address = 'Delivery address is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) {
      toast.error('Please fix the form errors');
      return;
    }

    setLoading(true);
    try {
      const orderData = {
        ...form,
        phone: form.phone.replace(/\s/g, ''),
        items: items.map((item) => ({
          product: item._id,
          name: item.name,
          quantity: item.quantity,
        })),
      };

      const { data } = await orderAPI.create(orderData);
      clearCart();
      toast.success('Order placed successfully!');
      navigate(`/order-success/${data._id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  return (
    <div className="page-container py-8 md:py-10">
      <PageHeader
        eyebrow="Checkout"
        title="Complete Your Order"
        subtitle="Home delivery — fill in your details below"
      />

      <form onSubmit={handleSubmit} className="grid gap-8 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <div className="card !p-6">
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-blue-light">
                <MapPin className="h-5 w-5 text-brand-blue" />
              </div>
              <h2 className="text-lg font-bold text-slate-900">Delivery Details</h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="form-label">Full Name *</label>
                <input
                  type="text"
                  value={form.customerName}
                  onChange={(e) => updateField('customerName', e.target.value)}
                  className={`input-field ${errors.customerName ? '!border-brand-red focus:!ring-brand-red/10' : ''}`}
                  placeholder="Your full name"
                />
                {errors.customerName && <p className="mt-1 text-sm text-brand-red">{errors.customerName}</p>}
              </div>
              <div>
                <label className="form-label">Phone Number *</label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => updateField('phone', e.target.value)}
                  className={`input-field ${errors.phone ? '!border-brand-red focus:!ring-brand-red/10' : ''}`}
                  placeholder="98XXXXXXXX"
                />
                {errors.phone && <p className="mt-1 text-sm text-brand-red">{errors.phone}</p>}
              </div>
              <div>
                <label className="form-label">Preferred Delivery Time</label>
                <select
                  value={form.deliveryTime}
                  onChange={(e) => updateField('deliveryTime', e.target.value)}
                  className="input-field"
                >
                  <option value="">Select time</option>
                  {DELIVERY_TIMES.map((time) => (
                    <option key={time} value={time}>{time}</option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="form-label">Delivery Address *</label>
                <textarea
                  value={form.address}
                  onChange={(e) => updateField('address', e.target.value)}
                  className={`input-field ${errors.address ? '!border-brand-red focus:!ring-brand-red/10' : ''}`}
                  rows={3}
                  placeholder="Street, area, city"
                />
                {errors.address && <p className="mt-1 text-sm text-brand-red">{errors.address}</p>}
              </div>
              <div className="sm:col-span-2">
                <label className="form-label">Nearby Landmark</label>
                <input
                  type="text"
                  value={form.landmark}
                  onChange={(e) => updateField('landmark', e.target.value)}
                  className="input-field"
                  placeholder="Near temple, school, etc."
                />
              </div>
              <div className="sm:col-span-2">
                <label className="form-label">Order Notes</label>
                <textarea
                  value={form.notes}
                  onChange={(e) => updateField('notes', e.target.value)}
                  className="input-field"
                  rows={2}
                  placeholder="Any special instructions..."
                />
              </div>
            </div>
          </div>

          <div className="card !p-6">
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-green-light">
                <CreditCard className="h-5 w-5 text-brand-green" />
              </div>
              <h2 className="text-lg font-bold text-slate-900">Payment Method</h2>
            </div>
            <div className="space-y-3">
              {PAYMENT_METHODS.map((method) => (
                <label
                  key={method.value}
                  className={`flex cursor-pointer items-start gap-4 rounded-2xl border-2 p-4 transition-all ${
                    form.paymentMethod === method.value
                      ? 'border-brand-green bg-brand-green-light shadow-sm'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value={method.value}
                    checked={form.paymentMethod === method.value}
                    onChange={(e) => updateField('paymentMethod', e.target.value)}
                    className="mt-1 accent-brand-green"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 font-semibold text-slate-900">
                      {method.value === 'COD' ? (
                        <Banknote className="h-5 w-5 text-brand-green" />
                      ) : (
                        <CreditCard className="h-5 w-5 text-brand-blue" />
                      )}
                      {method.label}
                    </div>
                    <p className="mt-1 text-sm text-slate-500">{method.description}</p>
                  </div>
                </label>
              ))}
            </div>

            {form.paymentMethod === 'QR' && (
              <div className="mt-4 rounded-2xl border-2 border-dashed border-brand-blue/30 bg-brand-blue-light p-6 text-center">
                <div className="mx-auto flex h-40 w-40 items-center justify-center rounded-2xl bg-white shadow-sm">
                  <QrCode className="h-24 w-24 text-slate-300" />
                </div>
                <p className="mt-4 text-sm font-medium text-brand-blue">
                  Please scan QR and mention your phone number in remarks.
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="card sticky top-24 h-fit !p-6">
          <div className="mb-4 flex items-center gap-2">
            <Truck className="h-5 w-5 text-brand-green" />
            <h2 className="text-lg font-bold text-slate-900">Order Summary</h2>
          </div>
          <div className="max-h-48 space-y-2 overflow-y-auto text-sm">
            {items.map((item) => (
              <div key={item._id} className="flex justify-between gap-2">
                <span className="line-clamp-1 flex-1 text-slate-600">{item.name} x{item.quantity}</span>
                <span className="font-medium text-slate-900">{formatPrice(item.price * item.quantity)}</span>
              </div>
            ))}
          </div>
          <div className="divider !my-4" />
          <div className="space-y-2 text-sm">
            <div className="flex justify-between text-slate-600">
              <span>Subtotal</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between text-brand-blue">
              <span>Delivery</span>
              <span>{deliveryCharge === 0 ? 'FREE' : formatPrice(deliveryCharge)}</span>
            </div>
            <div className="flex justify-between text-lg font-bold">
              <span className="text-slate-900">Total</span>
              <span className="text-brand-green">{formatPrice(total)}</span>
            </div>
          </div>
          <button type="submit" disabled={loading} className="btn-primary mt-6 w-full">
            {loading ? 'Placing Order...' : 'Place Order'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default Checkout;
