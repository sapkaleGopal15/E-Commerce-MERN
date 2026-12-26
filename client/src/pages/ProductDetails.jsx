import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { productsAPI } from '../utils/api';
import { useProduct } from '../context/ProductContext';
import { useAuth } from '../context/AuthContext';
import { usersAPI } from '../utils/api';
import Loader from '../components/Loader';
import { ProductDetailsSkeleton } from '../components/SkeletonLoader';
import toast from 'react-hot-toast';

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [inWishlist, setInWishlist] = useState(false);
  const { addToCart } = useProduct();
  const { user } = useAuth();

  useEffect(() => {
    productsAPI.getById(id).then(setProduct).catch(() => navigate('/')).finally(() => setLoading(false));
  }, [id, navigate]);

  useEffect(() => {
    if (user && product) {
      usersAPI.getWishlist().then((list) => {
        setInWishlist(list.some((p) => p._id === product._id));
      }).catch(() => {});
    }
  }, [user, product]);

  const handleWishlist = async () => {
    if (!user) {
      toast.error('Please login to add to wishlist');
      return;
    }
    try {
      if (inWishlist) {
        await usersAPI.removeWishlist(product._id);
        setInWishlist(false);
        toast.success('Removed from wishlist');
      } else {
        await usersAPI.addWishlist(product._id);
        setInWishlist(true);
        toast.success('Added to wishlist');
      }
    } catch (err) {
      toast.error(err.message || 'Failed');
    }
  };

  const handleAddToCart = () => {
    addToCart(product, quantity);
    toast.success('Added to cart');
    navigate('/cart');
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12">
        <ProductDetailsSkeleton />
      </div>
    );
  }

  if (!product) return null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid md:grid-cols-2 gap-8">
        <div className="rounded-xl overflow-hidden bg-white shadow-card">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-96 object-cover"
          />
        </div>
        <div>
          <div className="flex items-start justify-between gap-4">
            <h1 className="text-3xl font-bold text-gray-900">{product.name}</h1>
            <button
              onClick={handleWishlist}
              className="p-2 rounded-full hover:bg-gray-100 shrink-0"
            >
              <svg
                className={`w-6 h-6 ${inWishlist ? 'text-red-500 fill-red-500' : 'text-gray-500'}`}
                fill={inWishlist ? 'currentColor' : 'none'}
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </button>
          </div>
          <span className="inline-block mt-2 px-3 py-1 bg-primary-100 text-primary-700 text-sm font-medium rounded-full">
            {product.category}
          </span>
          <p className="mt-4 text-gray-600 leading-relaxed">{product.description}</p>
          <p className="mt-6 text-3xl font-bold text-primary-600">${product.price?.toFixed(2)}</p>
          <p className="mt-1 text-sm text-gray-500">In stock: {product.stock}</p>

          <div className="mt-8 flex flex-wrap gap-4">
            <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="w-12 h-12 flex items-center justify-center bg-gray-100 hover:bg-gray-200"
              >
                -
              </button>
              <span className="w-14 text-center font-semibold">{quantity}</span>
              <button
                onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                className="w-12 h-12 flex items-center justify-center bg-gray-100 hover:bg-gray-200"
              >
                +
              </button>
            </div>
            <button
              onClick={handleAddToCart}
              disabled={product.stock < 1}
              className="btn-primary flex-1 min-w-[180px] disabled:opacity-50"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
