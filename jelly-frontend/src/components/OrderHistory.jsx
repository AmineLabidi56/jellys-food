import React, { useEffect, useState } from 'react';
import { useAuth } from './AuthContext';

const OrderHistory = () => {
  const { token } = useAuth();
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/orders/myorders', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || 'Failed to load orders');
        setOrders(data);
      } catch (err) {
        setError(err.message);
      }
    };
    fetchHistory();
  }, [token]);

  if (error) return <div style={{ color: 'salmon' }}>Error: {error}</div>;
  if (orders.length === 0) return <div>You have no past orders.</div>;

  return (
    <div>
      <h2>My Orders</h2>
      {orders.map((o) => (
        <div key={o._id} style={{ border: '1px solid #ccc', padding: '10px', marginBottom: '10px' }}>
          <p>Order ID: {o._id}</p>
          <p>Total: {o.totalPrice.toFixed(2)} DT</p>
          <p>Created: {new Date(o.createdAt).toLocaleString()}</p>
          <p>Paid: {o.isPaid ? 'Yes' : 'No'}</p>
          <p>Delivered: {o.isDelivered ? 'Yes' : 'No'}</p>
        </div>
      ))}
    </div>
  );
};

export default OrderHistory;
