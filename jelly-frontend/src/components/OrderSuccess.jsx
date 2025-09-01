import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

function OrderSuccess() {
  const location = useLocation();
  const navigate = useNavigate();
  const orderId = location.state?.orderId || 'N/A';

  return (
    <div className="order-success">
      <div className="success-box">
        
        <h1>🎉 Order Placed Successfully!</h1>
        <p>Thank you for your order.</p>
        <p><strong>Order ID:</strong> {orderId}</p>
        <p>We'll start preparing your delicious food right away!</p>
        <button onClick={() => navigate('/')} className="back-home">
          Back to Home
        </button>
        <button onClick={() => navigate('/myorders')} className="view-orders">
          View My Orders
        </button>
      </div>
    </div>
  );
}

export default OrderSuccess;
