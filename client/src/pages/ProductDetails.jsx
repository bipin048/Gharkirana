import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Minus, Plus, ShoppingCart, ArrowLeft, Check } from 'lucide-react';
import { productAPI } from '../services/api';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/ProductCard';
import Loader from '../components/Loader';
import { formatPrice, getDiscountPercent } from '../data/constants';

const ProductDetails = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await productAPI.getById(id);
        setProduct(data);

        const { data: allProducts } = await productAPI.getAll({
          category: data.category,
          isPackage: 'false',
        });
        setRelated(allProducts.filter((p) => p._id !== data._id && !p.isPackage).slice(0, 4));
      } catch {
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) return <Loader className="min-h-[60vh]" size="lg" />;
  if (!product) {
    return (
      <div className="page-container py-16 text-center">
        <h2 className="text-2xl font-bold text-slate-900">Product not found</h2>
        <Link to="/products" className="btn-primary mt-6">Back to Products</Link>
      </div>
    );
  }

  const discount = getDiscountPercent(product.price, product.oldPrice);
  const outOfStock = product.stock <= 0;

  return (
    <div className="page-container py-8 md:py-10">
      <Link to="/products" className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition-colors hover:text-brand-green">
        <ArrowLeft className="h-4 w-4" /> Back to Products
      </Link>

      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-card">
          <img src={product.image} alt={product.name} className="aspect-square w-full object-cover" />
        </div>

        <div className="animate-slide-up">
          <span className="badge-green">{product.category}</span>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">{product.name}</h1>
          <p className="mt-2 text-slate-500">{product.unit}</p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="text-3xl font-bold text-brand-green">{formatPrice(product.price)}</span>
            {product.oldPrice && product.oldPrice > product.price && (
              <>
                <span className="text-xl text-slate-400 line-through">{formatPrice(product.oldPrice)}</span>
                <span className="badge-yellow">{discount}% OFF</span>
              </>
            )}
          </div>

          <div className="mt-4">
            {outOfStock ? (
              <span className="badge-red">Out of Stock</span>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-green">
                <Check className="h-4 w-4" /> In Stock — {product.stock} available
              </span>
            )}
          </div>

          <p className="mt-6 leading-relaxed text-slate-600">{product.description}</p>

          {!outOfStock && (
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <div className="qty-control">
                <button onClick={() => setQuantity((q) => Math.max(1, q - 1))} className="qty-btn">
                  <Minus className="h-4 w-4" />
                </button>
                <span className="min-w-[2.5rem] text-center text-lg font-semibold">{quantity}</span>
                <button onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))} className="qty-btn">
                  <Plus className="h-4 w-4" />
                </button>
              </div>
              <button onClick={() => addToCart(product, quantity)} className="btn-primary flex-1 sm:flex-none">
                <ShoppingCart className="h-5 w-5" />
                Add to Cart
              </button>
            </div>
          )}
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-20">
          <h2 className="section-title">Related Products</h2>
          <p className="section-subtitle">More from {product.category}</p>
          <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p._id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default ProductDetails;
