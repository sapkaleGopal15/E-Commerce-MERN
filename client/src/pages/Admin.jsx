import { useState, useEffect } from 'react';
import { productsAPI, ordersAPI } from '../utils/api';
import ProtectedRoute from '../components/ProtectedRoute';
import toast from 'react-hot-toast';

const CATEGORIES = ['Electronics', 'Clothing', 'Books', 'Home', 'Sports', 'Toys', 'Other'];

function AdminContent() {
  const [tab, setTab] = useState('orders');
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [productForm, setProductForm] = useState({
    name: '',
    description: '',
    price: '',
    category: 'Electronics',
    image: '',
    stock: '',
  });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    if (tab === 'products') {
      productsAPI.getAll({ limit: 100 }).then((d) => setProducts(d.products)).catch(console.error);
    } else {
      ordersAPI.getAll({ limit: 50 }).then((d) => setOrders(d.orders)).catch(console.error);
    }
    setLoading(false);
  }, [tab]);

  const loadProducts = () => {
    productsAPI.getAll({ limit: 100 }).then((d) => setProducts(d.products));
  };

  const handleSubmitProduct = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...productForm,
        price: parseFloat(productForm.price),
        stock: parseInt(productForm.stock),
      };
      if (editingId) {
        await productsAPI.update(editingId, payload);
        toast.success('Product updated');
      } else {
        await productsAPI.create(payload);
        toast.success('Product created');
      }
      setProductForm({ name: '', description: '', price: '', category: 'Electronics', image: '', stock: '' });
      setEditingId(null);
      loadProducts();
    } catch (err) {
      toast.error(err.message || 'Failed');
    }
  };

  const handleDeleteProduct = async (id) => {
    if (!confirm('Delete this product?')) return;
    try {
      await productsAPI.delete(id);
      toast.success('Product deleted');
      loadProducts();
    } catch (err) {
      toast.error(err.message || 'Failed');
    }
  };

  const handleOrderStatus = async (orderId, status) => {
    try {
      await ordersAPI.updateStatus(orderId, { status });
      toast.success('Order updated');
      ordersAPI.getAll({ limit: 50 }).then((d) => setOrders(d.orders));
    } catch (err) {
      toast.error(err.message || 'Failed');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-2xl font-bold text-gray-900 mb-8">Admin Dashboard</h1>

      <div className="flex gap-2 mb-8">
        <button
          onClick={() => setTab('orders')}
          className={`px-4 py-2 rounded-lg font-medium ${tab === 'orders' ? 'bg-primary-600 text-white' : 'bg-gray-200'}`}
        >
          Orders
        </button>
        <button
          onClick={() => setTab('products')}
          className={`px-4 py-2 rounded-lg font-medium ${tab === 'products' ? 'bg-primary-600 text-white' : 'bg-gray-200'}`}
        >
          Products
        </button>
      </div>

      {tab === 'orders' && (
        <div className="space-y-4">
          {loading ? (
            <div className="text-center py-12">Loading...</div>
          ) : orders.length === 0 ? (
            <p className="text-gray-500">No orders</p>
          ) : (
            orders.map((o) => (
              <div key={o._id} className="bg-white rounded-xl shadow-card p-4">
                <div className="flex flex-wrap justify-between gap-2 mb-2">
                  <span className="font-medium">#{o._id?.slice(-6).toUpperCase()}</span>
                  <span>{o.user?.name} - {o.user?.email}</span>
                  <span className="font-semibold">${o.totalPrice?.toFixed(2)}</span>
                </div>
                <select
                  value={o.status}
                  onChange={(e) => handleOrderStatus(o._id, e.target.value)}
                  className="input-field py-2 w-auto"
                >
                  <option value="pending">Pending</option>
                  <option value="processing">Processing</option>
                  <option value="shipped">Shipped</option>
                  <option value="delivered">Delivered</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>
            ))
          )}
        </div>
      )}

      {tab === 'products' && (
        <div className="grid lg:grid-cols-2 gap-8">
          <form onSubmit={handleSubmitProduct} className="bg-white rounded-xl shadow-card p-6 space-y-4">
            <h2 className="font-semibold">{editingId ? 'Edit Product' : 'Add Product'}</h2>
            <input
              placeholder="Name"
              value={productForm.name}
              onChange={(e) => setProductForm((f) => ({ ...f, name: e.target.value }))}
              className="input-field"
              required
            />
            <textarea
              placeholder="Description"
              value={productForm.description}
              onChange={(e) => setProductForm((f) => ({ ...f, description: e.target.value }))}
              className="input-field"
              rows={3}
              required
            />
            <div className="grid grid-cols-2 gap-4">
              <input
                type="number"
                placeholder="Price"
                value={productForm.price}
                onChange={(e) => setProductForm((f) => ({ ...f, price: e.target.value }))}
                className="input-field"
                required
              />
              <input
                type="number"
                placeholder="Stock"
                value={productForm.stock}
                onChange={(e) => setProductForm((f) => ({ ...f, stock: e.target.value }))}
                className="input-field"
                required
              />
            </div>
            <select
              value={productForm.category}
              onChange={(e) => setProductForm((f) => ({ ...f, category: e.target.value }))}
              className="input-field"
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            <input
              placeholder="Image URL"
              value={productForm.image}
              onChange={(e) => setProductForm((f) => ({ ...f, image: e.target.value }))}
              className="input-field"
            />
            <div className="flex gap-2">
              <button type="submit" className="btn-primary">
                {editingId ? 'Update' : 'Add'}
              </button>
              {editingId && (
                <button
                  type="button"
                  onClick={() => { setEditingId(null); setProductForm({ name: '', description: '', price: '', category: 'Electronics', image: '', stock: '' }); }}
                  className="btn-secondary"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>

          <div className="space-y-2 max-h-[600px] overflow-y-auto">
            {products.map((p) => (
              <div key={p._id} className="flex gap-4 p-3 bg-white rounded-lg shadow">
                <img src={p.image} alt={p.name} className="w-16 h-16 object-cover rounded" />
                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate">{p.name}</p>
                  <p className="text-sm text-gray-500">${p.price} | {p.stock} in stock</p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setEditingId(p._id);
                      setProductForm({
                        name: p.name,
                        description: p.description,
                        price: p.price,
                        category: p.category,
                        image: p.image,
                        stock: p.stock,
                      });
                    }}
                    className="text-primary-600 hover:underline"
                  >
                    Edit
                  </button>
                  <button onClick={() => handleDeleteProduct(p._id)} className="text-red-600 hover:underline">
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function Admin() {
  return (
    <ProtectedRoute adminOnly>
      <AdminContent />
    </ProtectedRoute>
  );
}
