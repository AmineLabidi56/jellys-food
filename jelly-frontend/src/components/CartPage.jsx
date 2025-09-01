// src/components/CartPage.jsx
import React, { useState, useEffect } from 'react';
import { useCart } from './CartContext';
import { useNavigate } from 'react-router-dom';
import { useAuth } from './AuthContext';

const DELIVERY_FEE = 5.0;
const TAX_RATE = 0.18; // 18% tax

function CartPage() {
  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    subtotal,
    totalPrice,
    clearCart,
    promoCode,
    discount,
    applyPromo
  } = useCart();
  
  const { user, token } = useAuth() || {};
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);
  const [promoInput, setPromoInput] = useState(promoCode || '');
  const [promoMessage, setPromoMessage] = useState('');

  useEffect(() => {
    if (!user) return;
  }, [user]);

  const handleCheckout = async () => {
    setError('');

    if (!user || !token) {
      navigate('/login');
      return;
    }

    if (cartItems.length === 0) {
      setError('Your cart is empty.');
      return;
    }

    setLoading(true);
    try {
      const taxAmount = parseFloat((totalPrice * TAX_RATE).toFixed(2));
      const orderTotal = parseFloat((totalPrice + taxAmount + DELIVERY_FEE).toFixed(2));

      const orderData = {
        user: user._id,
        orderItems: cartItems.map(item => ({
          name: item.name,
          quantity: item.quantity,
          image: item.image,
          price: item.price,
          product: item.productId || null,
          selectedOptions: {
            size: item.selectedOptions?.size || '',
            sauce: item.selectedOptions?.sauce || '',
            extras: item.selectedOptions?.extras || [],
            specialInstructions: item.selectedOptions?.specialInstructions || '',
          },
        })),
        shippingAddress: user?.addresses?.[0] || {
          street: "123 Food St",
          city: "Tunis",
          postalCode: "1000",
          country: "Tunisia"
        },
        paymentMethod: "Cash on Delivery",
        itemsPrice: parseFloat(totalPrice.toFixed(2)),
        taxPrice: taxAmount,
        shippingPrice: DELIVERY_FEE,
        discount: discount,
        totalPrice: orderTotal,
        promoCode: promoCode || ''
      };

      const res = await fetch("http://localhost:5000/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(orderData),
      });

      const data = await res.json();
      
      if (!res.ok) throw new Error(data.message || "Failed to create order");

      clearCart();
      setCheckoutSuccess(true);

      setTimeout(() => {
        navigate("/order-success", { state: { orderId: data._id } });
      }, 1500);
    } catch (error) {
      setError(error.message || "Error placing order. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleApplyPromo = () => {
    applyPromo(promoInput.trim().toUpperCase());
    if (promoInput.trim() === '') {
      setPromoMessage('Please enter a promo code.');
    } else {
      setPromoMessage(`Promo code "${promoInput.toUpperCase()}" applied!`);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="cart-empty">
        <h2>Your Cart is Empty</h2>
        <p>Add some delicious food to your cart first!</p>
        <button onClick={() => navigate('/')} className="btn-primary">
          Back to Menu
        </button>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h1>Your Order</h1>

      <div className="cart-items">
        {cartItems.map((item) => (
          <div
            key={item.id}
            className="cart-item"
            style={{
              display: 'flex',
              marginBottom: '20px',
              borderBottom: '1px solid #ddd',
              paddingBottom: '20px',
            }}
          >
            <img
              src={item.image}
              alt={item.name}
              onError={(e) => (e.target.src = '/fallback.png')}
              style={{
                width: '100px',
                height: '100px',
                objectFit: 'cover',
                borderRadius: '8px',
                marginRight: '20px',
              }}
            />

            <div className="item-details" style={{ flex: 1 }}>
              <h3>{item.name}</h3>
              <p>Price: {item.price.toFixed(2)} DT</p>

              {item.selectedOptions?.size && <p>Size: {item.selectedOptions.size}</p>}
              {item.selectedOptions?.sauce && <p>Sauce: {item.selectedOptions.sauce}</p>}
              {item.selectedOptions?.extras?.length > 0 && (
                <p>Extras: {item.selectedOptions.extras.join(', ')}</p>
              )}

              <div className="quantity-controls" style={{ marginTop: '10px' }}>
                <button
                  onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                  aria-label="decrease quantity"
                  disabled={loading}
                >–</button>
                <span style={{ margin: '0 10px' }}>{item.quantity}</span>
                <button
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  aria-label="increase quantity"
                  disabled={loading}
                >+</button>
              </div>
            </div>

            <div className="item-total" style={{ textAlign: 'right' }}>
              <p>{(item.price * item.quantity).toFixed(2)} DT</p>
              <button
                onClick={() => removeFromCart(item.id)}
                className="remove-btn"
                style={{ marginTop: '10px', color: 'red' }}
                disabled={loading}
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <h3>Order Summary</h3>

        <div className="promo-code">
          <input
            type="text"
            value={promoInput}
            placeholder="Enter promo code"
            onChange={(e) => setPromoInput(e.target.value)}
            disabled={loading}
          />
          <button onClick={handleApplyPromo} disabled={loading}>
            Apply
          </button>
          {promoMessage && <p style={{ color: 'green' }}>{promoMessage}</p>}
          {discount > 0 && <p>Discount: -{discount.toFixed(2)} DT</p>}
        </div>

        <div className="summary-row">
          <span>Subtotal:</span>
          <span>{subtotal.toFixed(2)} DT</span>
        </div>
        <div className="summary-row">
          <span>Tax ({TAX_RATE * 100}%):</span>
          <span>{(subtotal * TAX_RATE).toFixed(2)} DT</span>
        </div>
        <div className="summary-row">
          <span>Delivery Fee:</span>
          <span>{DELIVERY_FEE.toFixed(2)} DT</span>
        </div>
        <div className="summary-row total" style={{ fontWeight: '700' }}>
          <span>Total:</span>
          <span>{(totalPrice + (totalPrice * TAX_RATE) + DELIVERY_FEE).toFixed(2)} DT</span>
        </div>

        {error && <p style={{ color: 'salmon', marginTop: '10px' }}>{error}</p>}
        {checkoutSuccess && <p style={{ color: 'green', marginTop: '10px' }}>Order placed! Redirecting...</p>}

        <div className="cart-actions" style={{ marginTop: '15px' }}>
          <button onClick={clearCart} className="clear-btn" disabled={loading} style={{ marginRight: '10px' }}>
            Clear Cart
          </button>
          <button onClick={handleCheckout} className="checkout-btn" disabled={loading || cartItems.length === 0}>
            {loading ? 'Processing...' : 'Proceed to Checkout'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default CartPage;
