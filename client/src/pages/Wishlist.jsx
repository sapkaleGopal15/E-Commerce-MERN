import { useState, useEffect } from 'react';
import { usersAPI } from '../utils/api';
import ProductCard from '../components/ProductCard';
import ProtectedRoute from '../components/ProtectedRoute';
import Loader from '../components/Loader';

function WishlistContent() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    usersAPI.getWishlist().then(setProducts).catch(console.error).finally(() => setLoading(false));
  }, []);

  const wishlistIds = products.map((p) => p._id);
  const handleWishlistChange = () => {
    usersAPI.getWishlist().then(setProducts);
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Loader size="lg" />
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <p className="text-gray-500 text-lg">Your wishlist is empty.</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-2xl font-bold text-gray-900 mb-8">Wishlist ({products.length})</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {products.map((p) => (
          <ProductCard
            key={p._id}
            product={p}
            wishlistIds={wishlistIds}
            onWishlistChange={handleWishlistChange}
          />
        ))}
      </div>
    </div>
  );
}

export default function Wishlist() {
  return (
    <ProtectedRoute>
      <WishlistContent />
    </ProtectedRoute>
  );
}
