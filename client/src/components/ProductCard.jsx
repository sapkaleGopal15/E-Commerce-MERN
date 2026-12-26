import { Link } from 'react-router-dom';
import { useProduct } from '../context/ProductContext';
import { useAuth } from '../context/AuthContext';
import { usersAPI } from '../utils/api';
import toast from 'react-hot-toast';

export default function ProductCard({ product, wishlistIds = [], onWishlistChange }) {
  const { addToCart } = useProduct();
  const { user } = useAuth();
  const inWishlist = wishlistIds.includes(product._id);


  
  const handleWishlist = async (e) => {
    e.preventDefault();
    if (!user) {
      toast.error('Please login to add to wishlist');
      return;
    }
    try {
      if (inWishlist) {
        await usersAPI.removeWishlist(product._id);
        onWishlistChange?.((prev) => prev.filter((id) => id !== product._id));
        toast.success('Removed from wishlist');
      } else {
        await usersAPI.addWishlist(product._id);
        onWishlistChange?.((prev) => [...prev, product._id]);
        toast.success('Added to wishlist');
      }
    } catch (err) {
      toast.error(err.message || 'Failed to update wishlist');
    }
  };

  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart(product);
    toast.success('Added to cart');
  };

  return (
    <Link
      to={`/product/${product._id}`}
      className="group block bg-white rounded-xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 transform hover:-translate-y-1"
    >
      <div className="relative overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <button
          onClick={handleWishlist}
          className="absolute top-3 right-3 w-10 h-10 rounded-full bg-white/90 shadow flex items-center justify-center hover:bg-white transition-colors z-10"
        >
          <svg
            className={`w-5 h-5 ${inWishlist ? 'text-red-500 fill-red-500' : 'text-gray-600'}`}
            fill={inWishlist ? 'currentColor' : 'none'}
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
            />
          </svg>
        </button>
        <div className="absolute bottom-3 left-3">
          <span className="px-2.5 py-1 bg-primary-600 text-white text-xs font-semibold rounded-full">
            {product.category}
          </span>
        </div>
      </div>
      <div className="p-5">
        <h3 className="font-semibold text-gray-900 line-clamp-2 group-hover:text-primary-600 transition-colors">
          {product.name}
        </h3>
        <p className="text-gray-500 text-sm mt-1 line-clamp-2">{product.description}</p>
        <div className="mt-3 flex items-center justify-between">
          <span className="text-xl font-bold text-primary-600">${product.price?.toFixed(2)}</span>
          <button
            onClick={handleAddToCart}
            className="btn-primary py-2 px-4 text-sm"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </Link>
  );
}
