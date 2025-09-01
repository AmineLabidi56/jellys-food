// src/components/MyOrders.jsx
import React, { useEffect, useState } from "react";
import { FiClock, FiCheckCircle, FiCalendar, FiDollarSign, FiTruck, FiLoader } from "react-icons/fi";
import { useAuth } from "./AuthContext"; // adjust path if needed

function MyOrders() {
  const { token } = useAuth();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchOrders = async () => {
    if (!token) {
      setError("Please login to view your orders");
      setLoading(false);
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/orders/myorders", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to fetch orders");
      setOrders(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, [token]); // refetch if token changes

  const handleCancelOrder = async (id) => {
    if (!window.confirm("Are you sure you want to cancel this order?")) return;

    try {
      const res = await fetch(`http://localhost:5000/api/orders/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to cancel order");

      setOrders((prev) => prev.filter((order) => order._id !== id));
    } catch (err) {
      alert(err.message);
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "Processing":
      case "Cooking":
        return <FiLoader className="status-icon" />;
      case "On the way":
        return <FiTruck className="status-icon" />;
      case "Delivered":
        return <FiCheckCircle className="status-icon" />;
      case "Cancelled":
      default:
        return <FiClock className="status-icon" />;
    }
  };

  if (loading)
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading your orders...</p>
      </div>
    );

  if (error)
    return (
      <div className="error-container">
        <div className="error-icon">!</div>
        <p className="error-message">{error}</p>
        <button className="login-btn" onClick={() => (window.location.href = "/login")}>
          Go to Login
        </button>
      </div>
    );

  return (
    <div className="my-orders-container">
      <div className="orders-header">
        <h1>My Orders</h1>
        <p>Review your order history and status</p>
      </div>

      {orders.length === 0 ? (
        <div className="empty-orders">
          <h3>No Orders Yet</h3>
          <p>You haven't placed any orders yet. Start shopping now!</p>
          <button className="shop-now-btn" onClick={() => (window.location.href = "/")}>
            Browse Menu
          </button>
        </div>
      ) : (
        <div className="orders-grid">
          {orders.map((order) => (
            <div key={order._id} className="order-card">
              <div className="order-header">
                <div className="order-meta">
                  <span className="order-id">Order #{order._id.substring(0, 8)}</span>
                  <span className={`status-badge ${order.orderStatus.toLowerCase().replace(" ", "-")}`}>
                    {getStatusIcon(order.orderStatus)}
                    {order.orderStatus}
                  </span>
                </div>
                <div className="order-date-total">
                  <span>
                    <FiCalendar className="icon" />
                    {new Date(order.createdAt).toLocaleDateString()}
                  </span>
                  <span>
                    <FiDollarSign className="icon" />
                    {order.totalPrice.toFixed(2)} DT
                  </span>
                </div>
              </div>

              <div className="order-items">
                <h4>Items Ordered</h4>
                <ul>
                  {order.orderItems.map((item, idx) => (
                    <li key={idx} className="order-item">
                      <div className="item-image">
                        <img src={item.image || "/food-placeholder.png"} alt={item.name} />
                      </div>
                      <div className="item-details">
                        <h5>{item.name}</h5>
                        <p>
                          {item.quantity} × {item.price.toFixed(2)} DT = {(item.quantity * item.price).toFixed(2)} DT
                        </p>
                        {item.size && <p>Size: {item.size}</p>}
                        {item.extras?.length > 0 && <p>Extras: {item.extras.join(", ")}</p>}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="order-footer">
                <div className="order-info">
                  <p>
                    <strong>Payment:</strong> {order.isPaid ? "Paid" : "Not Paid"}
                  </p>
                  <p>
                    <strong>Delivery Address:</strong> {order.shippingAddress.street}, {order.shippingAddress.city}
                  </p>
                </div>
                {order.orderStatus !== "Delivered" && order.orderStatus !== "Cancelled" && (
                  <button className="cancel-btn" onClick={() => handleCancelOrder(order._id)}>
                    Cancel Order
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyOrders;
