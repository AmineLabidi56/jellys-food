// components/PromoManagement.jsx
import React, { useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

function PromoManagement() {
  const { token } = useAuth();
  const [promos, setPromos] = useState([]);
  const [formData, setFormData] = useState({
    page: 'home',
    bannerImage: '',
    title: '',
    subtitle: '',
    priceText: '',
    price: '',
    isActive: true
  });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchPromos();
  }, []);

  const fetchPromos = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/promos', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      const data = await res.json();
      setPromos(data);
    } catch (err) {
      console.error('Failed to fetch promos:', err);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const url = editingId 
      ? `http://localhost:5000/api/promos/${editingId}`
      : 'http://localhost:5000/api/promos';
    const method = editingId ? 'PUT' : 'POST';

    try {
      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Failed to save promo');
      
      fetchPromos();
      setFormData({
        page: 'home',
        bannerImage: '',
        title: '',
        subtitle: '',
        priceText: '',
        price: '',
        isActive: true
      });
      setEditingId(null);
    } catch (err) {
      console.error('Error saving promo:', err);
    }
  };

  const handleEdit = (promo) => {
    setFormData({
      page: promo.page,
      bannerImage: promo.bannerImage,
      title: promo.title,
      subtitle: promo.subtitle,
      priceText: promo.priceText,
      price: promo.price,
      isActive: promo.isActive
    });
    setEditingId(promo._id);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this promo?')) return;
    try {
      await fetch(`http://localhost:5000/api/promos/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      fetchPromos();
    } catch (err) {
      console.error('Failed to delete promo:', err);
    }
  };

  return (
    <div className="promo-management">
      <h2>Manage Promotions</h2>
      
      <form onSubmit={handleSubmit}>
        <select name="page" value={formData.page} onChange={handleChange} required>
          <option value="home">Home Page</option>
          <option value="burgers">Burger Page</option>
          <option value="pizza">Pizza Page</option>
          <option value="chicken">Chicken Page</option>
          <option value="pasta">Pasta Page</option>
        </select>
        
        <input
          type="text"
          name="bannerImage"
          placeholder="Banner Image URL"
          value={formData.bannerImage}
          onChange={handleChange}
          required
        />
        
        <input
          type="text"
          name="title"
          placeholder="Title"
          value={formData.title}
          onChange={handleChange}
          required
        />
        
        <input
          type="text"
          name="subtitle"
          placeholder="Subtitle"
          value={formData.subtitle}
          onChange={handleChange}
          required
        />
        
        <input
          type="text"
          name="priceText"
          placeholder="Price Text (e.g., 'Limited Offer')"
          value={formData.priceText}
          onChange={handleChange}
          required
        />
        
        <input
          type="number"
          name="price"
          placeholder="Price"
          value={formData.price}
          onChange={handleChange}
          required
        />
        
        <label>
          <input
            type="checkbox"
            name="isActive"
            checked={formData.isActive}
            onChange={handleChange}
          />
          Active
        </label>
        
        <button type="submit">
          {editingId ? 'Update Promo' : 'Create Promo'}
        </button>
      </form>
      
      <div className="promo-list">
        <h3>Current Promotions</h3>
        <table>
          <thead>
            <tr>
              <th>Page</th>
              <th>Title</th>
              <th>Price</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {promos.map(promo => (
              <tr key={promo._id}>
                <td>{promo.page}</td>
                <td>{promo.title}</td>
                <td>{promo.price} DT</td>
                <td>{promo.isActive ? 'Active' : 'Inactive'}</td>
                <td>
                  <button onClick={() => handleEdit(promo)}>Edit</button>
                  <button onClick={() => handleDelete(promo._id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default PromoManagement;