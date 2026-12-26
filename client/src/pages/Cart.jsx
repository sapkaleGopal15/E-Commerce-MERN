import { Link } from 'react-router-dom';
import { useProduct } from '../context/ProductContext';

export default function Cart() {
  const { cart, removeFromCart, updateQuantity } = useProduct();

  const subtotal = cart.reduce((acc, i) => acc + i.price * i.quantity, 0);
  const tax = subtotal * 0.1;
  const shipping = subtotal > 100 ? 0 : 10;
  const total = subtotal + tax + shipping;

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gray-100 mb-6">
          <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-gray-900">Your cart is empty</h2>
        <p className="mt-2 text-gray-500">Add some products to get started.</p>
        <Link to="/" className="btn-primary inline-block mt-6">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-2xl font-bold text-gray-900 mb-8">Shopping Cart</h1>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {cart.map((item) => (
            <div
              key={item.product}
              className="flex gap-4 p-4 bg-white rounded-xl shadow-card"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-24 h-24 object-cover rounded-lg shrink-0"
              />
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-gray-900 truncate">{item.name}</h3>
                <p className="text-primary-600 font-semibold">${item.price?.toFixed(2)}</p>
                <div className="flex items-center gap-2 mt-2">
                  <button
                    onClick={() => updateQuantity(item.product, Math.max(1, item.quantity - 1))}
                    className="w-8 h-8 rounded border border-gray-300 hover:bg-gray-50"
                  >
                    -
                  </button>
                  <span className="w-8 text-center">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.product, item.quantity + 1)}
                    className="w-8 h-8 rounded border border-gray-300 hover:bg-gray-50"
                  >
                    +
                  </button>
                  <button
                    onClick={() => removeFromCart(item.product)}
                    className="ml-4 text-sm text-red-600 hover:underline"
                  >
                    Remove
                  </button>
                </div>
              </div>
              <div className="text-right">
                <p className="font-semibold">${(item.price * item.quantity).toFixed(2)}</p>
              </div>
            </div>
          ))}
        </div>

        <div>
          <div className="bg-white rounded-xl shadow-card p-6 sticky top-24">
            <h2 className="text-lg font-semibold mb-4">Order Summary</h2>
            <div className="space-y-2 text-gray-600">
              <p className="flex justify-between">Subtotal <span>${subtotal.toFixed(2)}</span></p>
              <p className="flex justify-between">Tax (10%) <span>${tax.toFixed(2)}</span></p>
              <p className="flex justify-between">Shipping <span>{shipping === 0 ? 'FREE' : `$${shipping}`}</span></p>
            </div>
            <p className="flex justify-between font-bold text-lg mt-4 pt-4 border-t">Total <span>${total.toFixed(2)}</span></p>
            <Link to="/checkout" className="btn-primary w-full block text-center mt-6">
              Proceed to Checkout
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
