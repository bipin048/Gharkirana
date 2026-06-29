import { useEffect, useState } from 'react';
import { Eye, X } from 'lucide-react';
import toast from 'react-hot-toast';
import { orderAPI, getErrorMessage } from '../services/api';
import Loader from '../components/Loader';
import EmptyState from '../components/EmptyState';
import { ORDER_STATUSES, PAYMENT_STATUSES, formatPrice } from '../data/constants';

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);

  const fetchOrders = async () => {
    try {
      const { data } = await orderAPI.getAll();
      setOrders(data);
    } catch (err) {
      toast.error(getErrorMessage(err, 'Failed to load orders'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const updateOrder = async (orderId, updates) => {
    try {
      const { data } = await orderAPI.updateStatus(orderId, updates);
      toast.success('Order updated');
      setOrders((prev) => prev.map((o) => (o._id === orderId ? data : o)));
      if (selectedOrder?._id === orderId) setSelectedOrder(data);
    } catch (err) {
      toast.error(getErrorMessage(err, 'Failed to update order'));
    }
  };

  const statusColor = (status) => {
    const colors = {
      Pending: 'bg-brand-yellow-light text-yellow-800',
      Confirmed: 'bg-brand-blue-light text-brand-blue',
      'Out for Delivery': 'bg-purple-100 text-purple-800',
      Delivered: 'bg-brand-green-light text-brand-green',
      Cancelled: 'bg-brand-red-light text-brand-red',
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const paymentColor = (status) =>
    status === 'Paid' ? 'bg-brand-green-light text-brand-green' : 'bg-brand-yellow-light text-yellow-800';

  if (loading) return <Loader className="min-h-[40vh]" />;

  return (
    <div className="animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Manage Orders</h1>
        <p className="mt-1 text-sm text-slate-500">{orders.length} total orders</p>
      </div>

      {orders.length === 0 ? (
        <div className="mt-8">
          <EmptyState title="No orders yet" description="Customer orders will appear here" />
        </div>
      ) : (
        <div className="card mt-6 overflow-hidden !p-0">
          <table className="admin-table min-w-[1000px]">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Phone</th>
                <th>Total</th>
                <th>Payment</th>
                <th>Pay Status</th>
                <th>Order Status</th>
                <th>Date</th>
                <th className="text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order._id}>
                  <td className="font-mono text-xs text-slate-500">{order._id.slice(-8)}</td>
                  <td className="font-medium text-slate-900">{order.customerName}</td>
                  <td>{order.phone}</td>
                  <td className="font-semibold text-brand-green">{formatPrice(order.total)}</td>
                  <td>{order.paymentMethod}</td>
                  <td>
                    <select
                      value={order.paymentStatus}
                      onChange={(e) => updateOrder(order._id, { paymentStatus: e.target.value })}
                      className={`rounded-lg border-0 px-2 py-1 text-xs font-semibold ${paymentColor(order.paymentStatus)}`}
                    >
                      {PAYMENT_STATUSES.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </td>
                  <td>
                    <select
                      value={order.orderStatus}
                      onChange={(e) => updateOrder(order._id, { orderStatus: e.target.value })}
                      className={`rounded-lg border-0 px-2 py-1 text-xs font-semibold ${statusColor(order.orderStatus)}`}
                    >
                      {ORDER_STATUSES.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </td>
                  <td className="text-slate-500">{new Date(order.createdAt).toLocaleDateString()}</td>
                  <td className="text-right">
                    <button
                      onClick={() => setSelectedOrder(order)}
                      className="rounded-lg p-2 hover:bg-slate-100"
                      aria-label="View order"
                    >
                      <Eye className="h-4 w-4 text-brand-blue" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-card-hover animate-slide-up">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-900">Order Details</h2>
              <button onClick={() => setSelectedOrder(null)} className="rounded-lg p-1 hover:bg-slate-100" aria-label="Close">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 space-y-2.5 rounded-xl bg-slate-50 p-4 text-sm">
              <p><span className="text-slate-500">Order ID:</span> <span className="font-mono font-medium">{selectedOrder._id}</span></p>
              <p><span className="text-slate-500">Customer:</span> <span className="font-medium">{selectedOrder.customerName}</span></p>
              <p><span className="text-slate-500">Phone:</span> {selectedOrder.phone}</p>
              <p><span className="text-slate-500">Address:</span> {selectedOrder.address}</p>
              {selectedOrder.landmark && <p><span className="text-slate-500">Landmark:</span> {selectedOrder.landmark}</p>}
              {selectedOrder.deliveryTime && <p><span className="text-slate-500">Delivery Time:</span> {selectedOrder.deliveryTime}</p>}
              {selectedOrder.notes && <p><span className="text-slate-500">Notes:</span> {selectedOrder.notes}</p>}
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div>
                <label className="form-label">Order Status</label>
                <select
                  value={selectedOrder.orderStatus}
                  onChange={(e) => updateOrder(selectedOrder._id, { orderStatus: e.target.value })}
                  className={`input-field py-2 text-sm ${statusColor(selectedOrder.orderStatus)}`}
                >
                  {ORDER_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label className="form-label">Payment Status</label>
                <select
                  value={selectedOrder.paymentStatus}
                  onChange={(e) => updateOrder(selectedOrder._id, { paymentStatus: e.target.value })}
                  className={`input-field py-2 text-sm ${paymentColor(selectedOrder.paymentStatus)}`}
                >
                  {PAYMENT_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            </div>

            <div className="divider !my-5">
              <p className="pt-4 font-semibold text-slate-900">Ordered Items</p>
              <ul className="mt-3 space-y-2">
                {selectedOrder.items.map((item, i) => (
                  <li key={i} className="flex justify-between text-sm">
                    <span className="text-slate-600">{item.name} x{item.quantity} ({item.unit})</span>
                    <span className="font-medium">{formatPrice(item.price * item.quantity)}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                <div className="flex justify-between text-sm text-slate-600">
                  <span>Subtotal</span>
                  <span>{formatPrice(selectedOrder.subtotal)}</span>
                </div>
                <div className="flex justify-between text-sm text-slate-600">
                  <span>Delivery Charge</span>
                  <span>{formatPrice(selectedOrder.deliveryCharge)}</span>
                </div>
                <div className="flex justify-between font-bold">
                  <span>Grand Total</span>
                  <span className="text-brand-green">{formatPrice(selectedOrder.total)}</span>
                </div>
                <div className="flex justify-between text-sm text-slate-500">
                  <span>Payment Method</span>
                  <span>{selectedOrder.paymentMethod}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminOrders;
