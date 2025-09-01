import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import PromoManagement from './PromoManagement'; // Your new component

function AdminPanel() {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState('products');

  // Sync activeTab state with current URL path on mount and location change
  useEffect(() => {
    if (location.pathname === '/admin') setActiveTab('products');
    else if (location.pathname === '/admin/orders') setActiveTab('orders');
    else if (location.pathname === '/admin/promos') setActiveTab('promos');
  }, [location.pathname]);

  // Existing state and logic for products
  const [products, setProducts] = useState([]);
  const [formData, setFormData] = useState({ 
    name: '', 
    price: '', 
    category: 'burger',
    image: '' 
  });
  const [editingProductId, setEditingProductId] = useState(null);
  const categories = ['burger', 'pizza', 'pasta', 'chicken'];
  const token = JSON.parse(localStorage.getItem('user'))?.token;

  useEffect(() => {
    if (activeTab === 'products') fetchProducts();
  }, [activeTab]);

  const fetchProducts = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/products');
      const data = await res.json();
      setProducts(data);
    } catch (err) {
      console.error('Failed to fetch products:', err);
    }
  };

  const handleDeleteProduct = async (id) => {
    try {
      await fetch(`http://localhost:5000/api/products/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchProducts();
    } catch (err) {
      console.error('Delete failed:', err);
    }
  };

  const handleEdit = (product) => {
    setFormData(product);
    setEditingProductId(product._id);
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    const method = editingProductId ? 'PUT' : 'POST';
    const url = editingProductId
      ? `http://localhost:5000/api/products/${editingProductId}`
      : 'http://localhost:5000/api/products';

    try {
      await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });
      setFormData({ name: '', price: '', category: 'burger', image: '' });
      setEditingProductId(null);
      fetchProducts();
    } catch (err) {
      console.error('Save failed:', err);
    }
  };

  return (
    <div className="admin-panel">
      <div className="admin-tabs">
        <button
          onClick={() => navigate('/admin')}
          className={activeTab === 'products' ? 'active' : ''}
        >
          Products
        </button>
        <button
          onClick={() => navigate('/admin/orders')}
          className={activeTab === 'orders' ? 'active' : ''}
        >
          Orders
        </button>
        <button
          onClick={() => navigate('/admin/promos')}
          className={activeTab === 'promos' ? 'active' : ''}
        >
          Promotions
        </button>
      </div>

      {activeTab === 'products' && (
        <div className="products-section">
          <h2>Manage Products</h2>

          <form className="product-form" onSubmit={handleFormSubmit}>
            <input
              name="name"
              placeholder="Product Name"
              value={formData.name}
              onChange={handleFormChange}
              required
            />
            <input
              name="price"
              placeholder="Price"
              type="number"
              value={formData.price}
              onChange={handleFormChange}
              required
            />
            <select
              name="category"
              value={formData.category}
              onChange={handleFormChange}
              required
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </option>
              ))}
            </select>
            <input
              name="image"
              placeholder="Image URL"
              value={formData.image}
              onChange={handleFormChange}
            />
            <button type="submit">
              {editingProductId ? 'Update Product' : 'Add Product'}
            </button>
          </form>

          <div className="table-container">
            <table className="product-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Price</th>
                  <th>Category</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((prod) => (
                  <tr key={prod._id}>
                    <td>{prod.name}</td>
                    <td>{prod.price} DT</td>
                    <td>{prod.category}</td>
                    <td>
                      <button onClick={() => handleEdit(prod)}>Edit</button>
                      <button onClick={() => handleDeleteProduct(prod._id)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'orders' && (
        <div className="orders-section">
          {/* Your existing orders management UI goes here */}
          <h2>Manage Orders</h2>
        </div>
      )}

      {activeTab === 'promos' && <PromoManagement />}
    </div>
  );
}

export default AdminPanel;
