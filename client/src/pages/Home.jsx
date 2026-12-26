import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { productsAPI } from '../utils/api';
import ProductCard from '../components/ProductCard';
import { ProductCardSkeleton } from '../components/SkeletonLoader';
import { useAuth } from '../context/AuthContext';
import { usersAPI } from '../utils/api';


const CATEGORIES = [
  'beauty',
  'fragrances',
  'furniture',
  'groceries',
  'home-decoration',
  'kitchen-accessories',
  'laptops',
  'mens-shirts',
  'mens-shoes',
  'mens-watches',
  'mobile-accessories',
  'motorcycle',
  'skin-care',
  'smartphones',
  'sports-accessories',
  'sunglasses',
  'tablets',
  'tops',
  'vehicle',
  'womens-bags',
  'womens-dresses',
  'womens-jewellery',
  'womens-shoes',
  'womens-watches'
];

export default function Home() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pages, setPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [wishlistIds, setWishlistIds] = useState([]);
  const { user } = useAuth();

  const page = parseInt(searchParams.get('page')) || 1;
  const search = searchParams.get('search') || '';
  const category = searchParams.get('category') || '';
  const minPrice = searchParams.get('minPrice') || '';
  const maxPrice = searchParams.get('maxPrice') || '';
  const sort = searchParams.get('sort') || '-createdAt';

  const updateParams = (updates) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      Object.entries(updates).forEach(([k, v]) => {
        if (v) next.set(k, v);
        else next.delete(k);
      });
      return next;
    });
  };

  useEffect(() => {
    const fetch = async () => {
      setLoading(true);
      try {
        const params = Object.fromEntries(searchParams);
        const data = await productsAPI.getAll(params);
        setProducts(data.products);
        setPages(data.pages);
        setTotal(data.total);
        
      } catch (err) {
        console.error(err);
      }
      setLoading(false);
    };
    fetch();
  }, [searchParams]);

  useEffect(() => {
    if (user) {
      usersAPI.getWishlist().then((list) => {
        setWishlistIds(list.map((p) => p._id));
      }).catch(() => {});
    }
  }, [user]);

  const handleSearch = (q) => {
    updateParams({ search: q || undefined, page: '1' });

  };

  console.log(category);
  

  return (
    <>
      <section className="relative bg-gradient-to-br from-primary-600 via-primary-500 to-primary-700 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-20 w-72 h-72 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-white rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl font-bold leading-tight">
              Discover Amazing Products
            </h1>
            <p className="mt-4 text-lg text-primary-100">
              Shop the latest trends with fast delivery and secure checkout. Your perfect purchase is just a click away.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#products" className="btn-secondary bg-white text-primary-700 hover:bg-primary-50">
                Shop Now
              </a>
              <a href="#products" className="border-2 border-white px-6 py-2.5 rounded-lg font-semibold hover:bg-white/10 transition-colors">
                Explore
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="products" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <h2 className="text-2xl font-bold text-gray-900">
            {total} Products
          </h2>

          <div className="flex flex-wrap gap-3 items-center">
            <select
              value={category}
              onChange={(e) => updateParams({ category: e.target.value || undefined, page: '1' })}
              className="input-field py-2 w-auto"
            >
              <option value="">All Categories</option>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            <input
              type="number"
              placeholder="Min $"
              value={minPrice}
              onChange={(e) => updateParams({ minPrice: e.target.value || undefined, page: '1' })}
              className="input-field py-2 w-24"
            />
            <input
              type="number"
              placeholder="Max $"
              value={maxPrice}
              onChange={(e) => updateParams({ maxPrice: e.target.value || undefined, page: '1' })}
              className="input-field py-2 w-24"
            />
            <select
              value={sort}
              onChange={(e) => updateParams({ sort: e.target.value || undefined, page: '1' })}
              className="input-field py-2 w-auto"
            >
              <option value="-createdAt">Newest</option>
              <option value="createdAt">Oldest</option>
              <option value="price">Price: Low to High</option>
              <option value="-price">Price: High to Low</option>
            </select>
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <ProductCardSkeleton key={i} />
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-500 text-lg">No products found. Try adjusting your filters.</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {products.map((p) => (
                <ProductCard
                  key={p._id}
                  product={p}
                  wishlistIds={wishlistIds}
                  onWishlistChange={setWishlistIds}
                />
              ))}
            </div>

            {pages > 1 && (
              <div className="flex justify-center gap-2 mt-12">
                <button
                  onClick={() => updateParams({ page: String(Math.max(1, page - 1)) })}
                  disabled={page === 1}
                  className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Previous
                </button>
                <span className="flex items-center px-4">
                  Page {page} of {pages}
                </span>
                <button
                  onClick={() => updateParams({ page: String(Math.min(pages, page + 1)) })}
                  disabled={page === pages}
                  className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </section>
    </>
  );
}
