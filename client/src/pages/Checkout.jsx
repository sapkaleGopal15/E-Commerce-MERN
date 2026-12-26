import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ordersAPI } from '../utils/api';
import { useProduct } from '../context/ProductContext';
import ProtectedRoute from '../components/ProtectedRoute';
import toast from 'react-hot-toast';

function CheckoutContent() {
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [country, setCountry] = useState('');
  const [loading, setLoading] = useState(false);
  const { cart, clearCart } = useProduct();
  const navigate = useNavigate();

  const subtotal = cart.reduce((acc, i) => acc + i.price * i.quantity, 0);
  const tax = subtotal * 0.1;
  const shipping = subtotal > 100 ? 0 : 10;
  const total = subtotal + tax + shipping;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!address || !city || !postalCode || !country) {
      toast.error('Please fill all shipping fields');
      return;
    }
    setLoading(true);
    try {
      await ordersAPI.create({
        orderItems: cart.map((i) => ({ product: i.product, quantity: i.quantity })),
        shippingAddress: { address, city, postalCode, country },
        paymentMethod: 'card',
      });
      clearCart();
      toast.success('Order placed successfully!');
      navigate('/profile');
    } catch (err) {
      toast.error(err.message || 'Failed to place order');
    }
    setLoading(false);
  };

  if (cart.length === 0 && !loading) {
    navigate('/cart');
    return null;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-2xl font-bold text-gray-900 mb-8">Checkout</h1>

      <form onSubmit={handleSubmit} className="grid lg:grid-cols-2 gap-8">
        <div className="space-y-4">
          <h2 className="font-semibold">Shipping Address</h2>
          <input
            type="text"
            placeholder="Address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="input-field"
            required
          />
          <div className="grid grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="City"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="input-field"
              required
            />
            <input
              type="text"
              placeholder="Postal Code"
              value={postalCode}
              onChange={(e) => setPostalCode(e.target.value)}
              className="input-field"
              required
            />
          </div>
          <input
            type="text"
            placeholder="Country"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            className="input-field"
            required
          />
        </div>

        <div>
          <div className="bg-white rounded-xl shadow-card p-6 sticky top-24">
            <h2 className="font-semibold mb-4">Order Summary</h2>
            <div className="space-y-2 max-h-60 overflow-y-auto">
              {cart.map((i) => (
                <div key={i.product} className="flex justify-between text-sm">
                  <span>{i.name} x {i.quantity}</span>
                  <span>${(i.price * i.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t space-y-1">
              <p className="flex justify-between">Subtotal <span>${subtotal.toFixed(2)}</span></p>
              <p className="flex justify-between">Tax <span>${tax.toFixed(2)}</span></p>
              <p className="flex justify-between">Shipping <span>{shipping === 0 ? 'FREE' : `$${shipping}`}</span></p>
              <p className="flex justify-between font-bold mt-2">Total <span>${total.toFixed(2)}</span></p>
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full mt-6 disabled:opacity-50">
              {loading ? 'Placing Order...' : 'Place Order'}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

export default function Checkout() {
  return (
    <ProtectedRoute>
      <CheckoutContent />
    </ProtectedRoute>
  );
}
