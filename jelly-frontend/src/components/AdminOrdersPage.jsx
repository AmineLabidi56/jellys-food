import React, { useEffect, useState } from 'react';

function AdminOrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const token = localStorage.getItem('authToken');

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/orders', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await res.json();
        if (!res.ok) throw new Error(data.message || 'Failed to load orders');

        setOrders(data);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchOrders();
  }, [token]);

  const markAsPaid = async (id) => {
    try {
      const res = await fetch(`http://localhost:5000/api/orders/paid/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
      });

      const updatedOrder = await res.json();
      if (!res.ok) throw new Error(updatedOrder.message || 'Failed to mark paid');

      setOrders(prev => prev.map(order => 
        order._id === id ? updatedOrder : order
      ));
    } catch (err) {
      alert('Error updating payment status: ' + err.message);
    }
  };

  const updateOrderStatus = async (id, newStatus) => {
    try {
      const res = await fetch(`http://localhost:5000/api/orders/status/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status: newStatus }),
      });

      const updatedOrder = await res.json();
      if (!res.ok) throw new Error(updatedOrder.message || 'Failed to update status');

      setOrders(prev => prev.map(order => 
        order._id === id ? updatedOrder : order
      ));
    } catch (err) {
      alert('Error updating status: ' + err.message);
    }
  };

  const deleteOrder = async (id) => {
    if (!window.confirm('Are you sure you want to delete this order?')) return;

    try {
      const res = await fetch(`http://localhost:5000/api/orders/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message || 'Failed to delete order');
      }

      setOrders(prev => prev.filter(order => order._id !== id));
    } catch (err) {
      alert('Error deleting order: ' + err.message);
    }
  };

  if (loading) return (
    <div className="loading-container">
      <div className="spinner"></div>
      <p>Loading orders...</p>
    </div>
  );
  
  if (error) return (
    <div className="error-container">
      <div className="error-icon">!</div>
      <p className="error-message">{error}</p>
    </div>
  );

  return (
    <div className="admin-panel">
      <h2>Admin Orders Panel</h2>
      {orders.length === 0 ? (
        <div className="empty-orders">
          <h3>No orders found</h3>
        </div>
      ) : (
        <div className="orders-grid">
          {orders.map((order) => (
            <div key={order._id} className="order-card">
              <div className="order-header">
                <div className="order-meta">
                  <span className="order-id">Order #{order._id.substring(0, 8)}</span>
                  <span className="status-badge">
                    {order.orderStatus}
                  </span>
                </div>
                <div className="order-date-total">
                  <span>${order.totalPrice.toFixed(2)}</span>
                  <span>{order.isPaid ? '✅ Paid' : '❌ Unpaid'}</span>
                </div>
              </div>

              <div className="order-items">
                <h4>Order Items</h4>
                <ul>
                  {order.orderItems.map((item, idx) => (
                    <li key={idx} className="order-item">
                      <div className="item-image">
                        <img 
                          src={item.image || '/food-placeholder.png'} 
                          alt={item.name} 
                        />
                      </div>
                      <div className="item-details">
                        <h5>{item.name}</h5>
                        <p>
                          {item.quantity} × ${item.price.toFixed(2)} = ${(item.quantity * item.price).toFixed(2)}
                        </p>
                        {item.size && <p>Size: {item.size}</p>}
                        {item.extras?.length > 0 && (
                          <p>Extras: {item.extras.join(', ')}</p>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="order-footer">
                <div className="customer-info">
                  <p><strong>Customer:</strong> {order.user?.fullName || 'Guest'}</p>
                  <p><strong>Email:</strong> {order.user?.email || 'N/A'}</p>
                </div>
                <div className="order-actions">
                  <select
                    value={order.orderStatus}
                    onChange={(e) => updateOrderStatus(order._id, e.target.value)}
                    className="status-select"
                  >
                    <option value="Processing">Processing</option>
                    <option value="Cooking">Cooking</option>
                    <option value="On the way">On the way</option>
                    <option value="Delivered">Delivered</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                  {!order.isPaid && (
                    <button 
                      onClick={() => markAsPaid(order._id)}
                      className="btn-mark-paid"
                    >
                      Mark Paid
                    </button>
                  )}
                  <button 
                    onClick={() => deleteOrder(order._id)}
                    className="btn-delete"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default AdminOrdersPage;
