import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, X, Star } from 'lucide-react';
import toast from 'react-hot-toast';
import { productAPI, categoryAPI, getErrorMessage } from '../services/api';
import Loader from '../components/Loader';
import ImageUploadField from '../components/ImageUploadField';
import { formatPrice } from '../data/constants';

const emptyForm = {
  name: '',
  description: '',
  category: '',
  price: '',
  oldPrice: '',
  unit: '',
  image: '',
  stock: '',
  isFeatured: false,
  isPackage: false,
  packageItems: '',
};

const validateForm = (form) => {
  if (!form.name.trim()) return 'Product name is required';
  if (!form.category) return 'Category is required';
  if (!form.unit.trim()) return 'Unit is required';
  if (!form.image.trim()) return 'Product image is required (URL or upload)';
  if (form.price === '' || Number(form.price) < 0) return 'Valid price is required';
  if (form.isPackage && !form.packageItems.trim()) return 'Package items are required for packages';
  return null;
};

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const fetchProducts = async () => {
    try {
      const { data } = await productAPI.getAll();
      setProducts(data);
    } catch (err) {
      toast.error(getErrorMessage(err, 'Failed to load products'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
    categoryAPI.getAll().then(({ data }) => setCategories(data)).catch(() => {});
  }, []);

  const openCreate = () => {
    setEditingId(null);
    setForm(emptyForm);
    setShowModal(true);
  };

  const openEdit = (product) => {
    setEditingId(product._id);
    setForm({
      name: product.name,
      description: product.description || '',
      category: product.category,
      price: product.price,
      oldPrice: product.oldPrice || '',
      unit: product.unit,
      image: product.image,
      stock: product.stock,
      isFeatured: product.isFeatured,
      isPackage: product.isPackage,
      packageItems: product.packageItems?.join(', ') || '',
    });
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const error = validateForm(form);
    if (error) {
      toast.error(error);
      return;
    }

    const payload = {
      name: form.name.trim(),
      description: form.description.trim(),
      category: form.category,
      price: Number(form.price),
      oldPrice: form.oldPrice ? Number(form.oldPrice) : undefined,
      unit: form.unit.trim(),
      image: form.image.trim(),
      stock: Number(form.stock) || 0,
      isFeatured: form.isFeatured,
      isPackage: form.isPackage,
      packageItems: form.packageItems
        ? form.packageItems.split(',').map((s) => s.trim()).filter(Boolean)
        : [],
    };

    try {
      if (editingId) {
        await productAPI.update(editingId, payload);
        toast.success('Product updated');
      } else {
        await productAPI.create(payload);
        toast.success('Product created');
      }
      setShowModal(false);
      fetchProducts();
    } catch (err) {
      toast.error(getErrorMessage(err, 'Operation failed'));
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this product?')) return;
    try {
      await productAPI.delete(id);
      toast.success('Product deleted');
      fetchProducts();
    } catch (err) {
      toast.error(getErrorMessage(err, 'Failed to delete product'));
    }
  };

  const toggleStock = async (product) => {
    try {
      await productAPI.update(product._id, { stock: product.stock > 0 ? 0 : 50 });
      toast.success(product.stock > 0 ? 'Marked out of stock' : 'Marked in stock');
      fetchProducts();
    } catch (err) {
      toast.error(getErrorMessage(err, 'Failed to update stock'));
    }
  };

  const toggleFeatured = async (product) => {
    try {
      await productAPI.update(product._id, { isFeatured: !product.isFeatured });
      toast.success(product.isFeatured ? 'Removed from featured' : 'Marked as featured');
      fetchProducts();
    } catch (err) {
      toast.error(getErrorMessage(err, 'Failed to update featured status'));
    }
  };

  if (loading) return <Loader className="min-h-[40vh]" />;

  return (
    <div className="animate-fade-in">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Manage Products</h1>
          <p className="mt-1 text-sm text-slate-500">{products.length} products in catalog</p>
        </div>
        <button onClick={openCreate} className="btn-primary">
          <Plus className="h-5 w-5" /> Add Product
        </button>
      </div>

      {products.length === 0 ? (
        <div className="card mt-8 py-16 text-center">
          <p className="text-lg font-semibold text-slate-900">No products yet</p>
          <p className="mt-2 text-slate-500">Add your first product using the button above</p>
        </div>
      ) : (
        <div className="card mt-6 overflow-hidden !p-0">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Featured</th>
                <th>Package</th>
                <th className="text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product._id}>
                  <td>
                    <div className="flex items-center gap-3">
                      <img src={product.image} alt="" className="h-10 w-10 rounded-lg object-cover ring-1 ring-slate-200" />
                      <span className="font-medium text-slate-900">{product.name}</span>
                    </div>
                  </td>
                  <td><span className="badge-green">{product.category}</span></td>
                  <td className="font-semibold text-brand-green">{formatPrice(product.price)}</td>
                  <td>
                    <button
                      onClick={() => toggleStock(product)}
                      className={product.stock > 0 ? 'badge-green cursor-pointer' : 'badge-red cursor-pointer'}
                    >
                      {product.stock > 0 ? `In Stock (${product.stock})` : 'Out of Stock'}
                    </button>
                  </td>
                  <td>
                    <button
                      onClick={() => toggleFeatured(product)}
                      className={`rounded-lg p-1.5 transition-colors ${product.isFeatured ? 'text-amber-500' : 'text-slate-300 hover:text-amber-500'}`}
                      aria-label="Toggle featured"
                    >
                      <Star className={`h-5 w-5 ${product.isFeatured ? 'fill-current' : ''}`} />
                    </button>
                  </td>
                  <td>{product.isPackage ? <span className="badge-blue">Yes</span> : <span className="text-slate-400">No</span>}</td>
                  <td>
                    <div className="flex justify-end gap-1">
                      <button onClick={() => openEdit(product)} className="rounded-lg p-2 hover:bg-slate-100" aria-label="Edit">
                        <Pencil className="h-4 w-4 text-brand-blue" />
                      </button>
                      <button onClick={() => handleDelete(product._id)} className="rounded-lg p-2 hover:bg-brand-red-light" aria-label="Delete">
                        <Trash2 className="h-4 w-4 text-brand-red" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-card-hover animate-slide-up">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-900">{editingId ? 'Edit Product' : 'Add Product'}</h2>
              <button onClick={() => setShowModal(false)} className="rounded-lg p-1 hover:bg-slate-100" aria-label="Close"><X className="h-5 w-5" /></button>
            </div>
            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div>
                <label className="form-label">Name *</label>
                <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input-field" />
              </div>
              <div>
                <label className="form-label">Unit *</label>
                <input value={form.unit} onChange={(e) => setForm({ ...form, unit: e.target.value })} className="input-field" placeholder="1kg, 1L, 25kg bag" />
              </div>
              <ImageUploadField
                value={form.image}
                onChange={(url) => setForm({ ...form, image: url })}
              />
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="form-label">Price (Rs.) *</label>
                  <input type="number" min="0" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} className="input-field" />
                </div>
                <div>
                  <label className="form-label">Old Price</label>
                  <input type="number" min="0" value={form.oldPrice} onChange={(e) => setForm({ ...form, oldPrice: e.target.value })} className="input-field" />
                </div>
              </div>
              <div>
                <label className="form-label">Stock</label>
                <input type="number" min="0" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} className="input-field" />
              </div>
              <div>
                <label className="form-label">Category *</label>
                <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="input-field">
                  <option value="">Select category</option>
                  {categories.map((c) => <option key={c._id} value={c.name}>{c.name}</option>)}
                </select>
              </div>
              <div>
                <label className="form-label">Description</label>
                <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="input-field" rows={2} />
              </div>
              <div className="flex flex-wrap gap-4">
                <label className="flex items-center gap-2 text-sm">
                  <input type="checkbox" checked={form.isFeatured} onChange={(e) => setForm({ ...form, isFeatured: e.target.checked })} className="accent-brand-green" />
                  Featured product
                </label>
                <label className="flex items-center gap-2 text-sm">
                  <input type="checkbox" checked={form.isPackage} onChange={(e) => setForm({ ...form, isPackage: e.target.checked })} className="accent-brand-green" />
                  Monthly package
                </label>
              </div>
              {form.isPackage && (
                <div>
                  <label className="form-label">Package Items (comma separated) *</label>
                  <input value={form.packageItems} onChange={(e) => setForm({ ...form, packageItems: e.target.value })} className="input-field" placeholder="Rice 5kg, Dal 1kg, Oil 1L" />
                </div>
              )}
              <button type="submit" className="btn-primary w-full">{editingId ? 'Update Product' : 'Create Product'}</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminProducts;
