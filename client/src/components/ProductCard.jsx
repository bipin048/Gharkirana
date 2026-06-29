import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatPrice, getDiscountPercent } from '../data/constants';

const ProductCard = ({ product, showQuantity = true }) => {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const discount = getDiscountPercent(product.price, product.oldPrice);
  const outOfStock = product.stock <= 0;

  const handleAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, quantity);
    setQuantity(1);
  };

  return (
    <div className="card-interactive group flex flex-col overflow-hidden !p-0">
      <Link to={`/products/${product._id}`} className="relative block aspect-square overflow-hidden bg-slate-50">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        {discount > 0 && (
          <span className="badge-yellow absolute left-3 top-3 shadow-sm">
            {discount}% OFF
          </span>
        )}
        {outOfStock && (
          <span className="badge-red absolute right-3 top-3 shadow-sm">Out of Stock</span>
        )}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/20 to-transparent p-3 opacity-0 transition-opacity group-hover:opacity-100">
          <span className="text-xs font-medium text-white">View details</span>
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <Link to={`/products/${product._id}`}>
          <h3 className="line-clamp-2 text-sm font-semibold leading-snug text-slate-900 transition-colors group-hover:text-brand-green md:text-base">
            {product.name}
          </h3>
        </Link>
        <p className="mt-1 text-xs text-slate-500">{product.unit}</p>

        <div className="mt-2.5 flex items-baseline gap-2">
          <span className="text-lg font-bold text-brand-green">{formatPrice(product.price)}</span>
          {product.oldPrice && product.oldPrice > product.price && (
            <span className="text-xs text-slate-400 line-through">{formatPrice(product.oldPrice)}</span>
          )}
        </div>

        <div className="mt-1.5">
          {outOfStock ? (
            <span className="text-xs font-medium text-brand-red">Unavailable</span>
          ) : (
            <span className="badge-green">In Stock</span>
          )}
        </div>

        <div className="mt-auto flex flex-col gap-3 pt-4">
          {showQuantity && !outOfStock && (
            <div className="qty-control justify-center">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="qty-btn"
                aria-label="Decrease quantity"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="min-w-[2rem] text-center text-sm font-semibold">{quantity}</span>
              <button
                onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                className="qty-btn"
                aria-label="Increase quantity"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
          <button
            onClick={handleAdd}
            disabled={outOfStock}
            className="btn-primary w-full !py-2.5 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <ShoppingCart className="h-4 w-4" />
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
