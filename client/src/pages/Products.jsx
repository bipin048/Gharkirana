import { useEffect, useState, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, X, SlidersHorizontal } from 'lucide-react';
import { productAPI, categoryAPI } from '../services/api';
import ProductCard from '../components/ProductCard';
import PageHeader from '../components/PageHeader';
import Loader from '../components/Loader';
import EmptyState from '../components/EmptyState';

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);
  const [searchInput, setSearchInput] = useState(searchParams.get('search') || '');

  const filters = {
    search: searchParams.get('search') || '',
    category: searchParams.get('category') || '',
    minPrice: searchParams.get('minPrice') || '',
    maxPrice: searchParams.get('maxPrice') || '',
    inStock: searchParams.get('inStock') || '',
  };

  const activeFilterCount = [filters.category, filters.minPrice, filters.maxPrice, filters.inStock, filters.search].filter(Boolean).length;

  useEffect(() => {
    setSearchInput(filters.search);
  }, [filters.search]);

  useEffect(() => {
    categoryAPI.getAll().then(({ data }) => {
      setCategories(data.filter((c) => c.slug !== 'monthly-packages'));
    });
  }, []);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const params = { isPackage: 'false' };
        if (filters.search) params.search = filters.search;
        if (filters.category) params.category = filters.category;
        if (filters.minPrice) params.minPrice = filters.minPrice;
        if (filters.maxPrice) params.maxPrice = filters.maxPrice;
        if (filters.inStock) params.inStock = filters.inStock;

        const { data } = await productAPI.getAll(params);
        setProducts(data);
      } catch {
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [searchParams]);

  const updateFilter = useCallback((key, value) => {
    const newParams = new URLSearchParams(searchParams);
    if (value) newParams.set(key, value);
    else newParams.delete(key);
    setSearchParams(newParams);
  }, [searchParams, setSearchParams]);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchInput !== filters.search) {
        updateFilter('search', searchInput);
      }
    }, 400);
    return () => clearTimeout(timer);
  }, [searchInput, filters.search, updateFilter]);

  const clearFilters = () => {
    setSearchInput('');
    setSearchParams({});
  };

  const FilterPanel = () => (
    <div className="space-y-5">
      <div>
        <label className="form-label">Search</label>
        <input
          type="text"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          placeholder="Search products..."
          className="input-field"
        />
      </div>
      <div>
        <label className="form-label">Category</label>
        <select
          value={filters.category}
          onChange={(e) => updateFilter('category', e.target.value)}
          className="input-field"
        >
          <option value="">All Categories</option>
          {categories.map((cat) => (
            <option key={cat._id} value={cat.name}>{cat.name}</option>
          ))}
        </select>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="form-label">Min Price</label>
          <input
            type="number"
            value={filters.minPrice}
            onChange={(e) => updateFilter('minPrice', e.target.value)}
            placeholder="0"
            className="input-field"
          />
        </div>
        <div>
          <label className="form-label">Max Price</label>
          <input
            type="number"
            value={filters.maxPrice}
            onChange={(e) => updateFilter('maxPrice', e.target.value)}
            placeholder="10000"
            className="input-field"
          />
        </div>
      </div>
      <div>
        <label className="form-label">Availability</label>
        <select
          value={filters.inStock}
          onChange={(e) => updateFilter('inStock', e.target.value)}
          className="input-field"
        >
          <option value="">All</option>
          <option value="true">In Stock</option>
          <option value="false">Out of Stock</option>
        </select>
      </div>
      {activeFilterCount > 0 && (
        <button onClick={clearFilters} className="flex items-center gap-2 text-sm font-medium text-brand-red hover:underline">
          <X className="h-4 w-4" /> Clear all filters
        </button>
      )}
    </div>
  );

  return (
    <div className="page-container py-8 md:py-10">
      <PageHeader
        eyebrow="Browse"
        title="All Products"
        subtitle="Explore our full collection of fresh groceries and daily essentials"
      />

      <div className="flex gap-8">
        <aside className="hidden w-72 shrink-0 lg:block">
          <div className="card sticky top-24 !p-5">
            <div className="mb-5 flex items-center gap-2">
              <SlidersHorizontal className="h-4 w-4 text-brand-green" />
              <h3 className="font-bold text-slate-900">Filters</h3>
            </div>
            <FilterPanel />
          </div>
        </aside>

        <div className="flex-1">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium shadow-sm transition-colors hover:border-brand-green/30 lg:hidden"
            >
              <Filter className="h-4 w-4" /> Filters
              {activeFilterCount > 0 && (
                <span className="badge-green">{activeFilterCount}</span>
              )}
            </button>
            {!loading && products.length > 0 && (
              <p className="text-sm text-slate-500">
                Showing <span className="font-semibold text-slate-700">{products.length}</span> products
              </p>
            )}
          </div>

          {showFilters && (
            <div className="card mb-6 lg:hidden !p-5">
              <FilterPanel />
            </div>
          )}

          {filters.category && (
            <div className="mb-4 flex flex-wrap gap-2">
              <span className="badge-green flex items-center gap-1">
                {filters.category}
                <button onClick={() => updateFilter('category', '')}><X className="h-3 w-3" /></button>
              </span>
            </div>
          )}

          {loading ? (
            <Loader className="min-h-[40vh]" />
          ) : products.length === 0 ? (
            <EmptyState
              title="No products found"
              description="Try adjusting your filters or search term"
              actionLabel="Clear Filters"
              actionLink="/products"
            />
          ) : (
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
              {products.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Products;
