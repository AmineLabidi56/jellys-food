import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { FiPlus, FiMinus, FiChevronLeft } from 'react-icons/fi';
import { useCart } from './CartContext';
import { useAuth } from './AuthContext';

function OrderPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { isLoggedIn } = useAuth();

  const [item, setItem] = useState(location.state?.item || null);
  const [quantity, setQuantity] = useState(1);
  const [selectedOptions, setSelectedOptions] = useState({
    size: 'medium',
    sauce: '',
    extras: [],
    specialInstructions: ''
  });

  // Delayed fallback check for item in localStorage if location.state is missing
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!item) {
        const savedItem = localStorage.getItem('pendingItem');
        if (savedItem) {
          setItem(JSON.parse(savedItem));
          localStorage.removeItem('pendingItem');
        } else {
          navigate('/');
        }
      }
    }, 50); // slight delay to allow location.state to load

    return () => clearTimeout(timer);
  }, [navigate]);

  const customizationOptions = {
    sizes: [
      { id: 'small', name: 'Small', price: 0 },
      { id: 'medium', name: 'Medium', price: 2 },
      { id: 'large', name: 'Large', price: 4 }
    ],
    sauces: {
      burger: [
        { id: 'mayo', name: 'Garlic Mayo', price: 1.5, icon: '🧄' },
        { id: 'spicy', name: 'Spicy Chipotle', price: 1.5, icon: '🌶️' },
        { id: 'bbq', name: 'Smoky BBQ', price: 1.5, icon: '🔥' },
        { id: 'truffle', name: 'Truffle Aioli', price: 2.5, icon: '🍄' }
      ],
      pizza: [
        { id: 'garlic', name: 'Garlic Dip', price: 1, icon: '🧄' },
        { id: 'ranch', name: 'Ranch', price: 1, icon: '🥛' },
        { id: 'marinara', name: 'Marinara', price: 1, icon: '🍅' }
      ],
      chicken: [
        { id: 'buffalo', name: 'Buffalo', price: 1.5, icon: '🌶️' },
        { id: 'honey', name: 'Honey Mustard', price: 1.5, icon: '🍯' },
        { id: 'bbq', name: 'BBQ', price: 1.5, icon: '🔥' }
      ],
      pasta: [
        { id: 'pesto', name: 'Pesto', price: 2, icon: '🌿' },
        { id: 'alfredo', name: 'Alfredo', price: 2, icon: '🥛' },
        { id: 'marinara', name: 'Marinara', price: 1, icon: '🍅' }
      ]
    },
    extras: {
      burger: [
        { id: 'bacon', name: 'Crispy Bacon', price: 3, icon: '🥓' },
        { id: 'avocado', name: 'Avocado', price: 2.5, icon: '🥑' },
        { id: 'egg', name: 'Fried Egg', price: 2, icon: '🍳' },
        { id: 'cheese', name: 'Extra Cheese', price: 2, icon: '🧀' }
      ],
      pizza: [
        { id: 'pepperoni', name: 'Pepperoni', price: 3, icon: '🍕' },
        { id: 'mushrooms', name: 'Mushrooms', price: 2, icon: '🍄' },
        { id: 'olives', name: 'Olives', price: 1.5, icon: '🫒' }
      ],
      chicken: [
        { id: 'cheese', name: 'Cheese Dip', price: 2, icon: '🧀' },
        { id: 'fries', name: 'Side Fries', price: 3, icon: '🍟' },
        { id: 'slaw', name: 'Coleslaw', price: 2, icon: '🥗' }
      ],
      pasta: [
        { id: 'shrimp', name: 'Grilled Shrimp', price: 5, icon: '🍤' },
        { id: 'chicken', name: 'Grilled Chicken', price: 4, icon: '🍗' },
        { id: 'mushrooms', name: 'Mushrooms', price: 2, icon: '🍄' }
      ]
    }
  };

  const calculateTotal = () => {
    const sizePrice = customizationOptions.sizes.find(s => s.id === selectedOptions.size)?.price || 0;
    const saucePrice = customizationOptions.sauces[item?.type]?.find(s => s.id === selectedOptions.sauce)?.price || 0;
    const extrasPrice = customizationOptions.extras[item?.type]?.filter(e => selectedOptions.extras.includes(e.id))
      .reduce((sum, e) => sum + e.price, 0);

    return (item.price + sizePrice + saucePrice + extrasPrice) * quantity;
  };

  const handleOptionChange = (optionType, value) => {
    if (optionType === 'extras') {
      setSelectedOptions(prev => ({
        ...prev,
        extras: prev.extras.includes(value)
          ? prev.extras.filter(id => id !== value)
          : [...prev.extras, value]
      }));
    } else {
      setSelectedOptions(prev => ({ ...prev, [optionType]: value }));
    }
  };

  const handleAddToCart = () => {
    if (!isLoggedIn) {
      localStorage.setItem('pendingItem', JSON.stringify(item));
      navigate('/login');
      return;
    }

    const cartItem = {
      id: Date.now(),
      name: item.name,
      image: item.image,
      price: item.price,
      quantity,
      selectedOptions,
      totalPrice: calculateTotal()
    };

    addToCart(cartItem);
    navigate('/cart');
  };

  if (!item) {
    return (
      <div className="order-error">
        <h2>No item selected</h2>
        <p>Please go back and select an item to customize</p>
        <button onClick={() => navigate(-1)} className="back-button">
          <FiChevronLeft /> Back to Menu
        </button>
      </div>
    );
  }

  return (
    <div className="modern-order-page">
      <header className="order-header">
        <button onClick={() => navigate(-1)} className="back-button">
          <FiChevronLeft /> Back
        </button>
        <h1>Customize Your Order</h1>
      </header>

      <main className="order-container">
        <section className="item-preview">
          <div className="item-image-container">
            <img src={item.image} alt={item.name} className="item-image" />
            <div className="item-badge">{item.type.toUpperCase()}</div>
          </div>
          <div className="item-details">
            <h2 className="item-name">{item.name}</h2>
            <p className="item-description">
              {item.type === 'burger' && 'Juicy patty with fresh ingredients'}
              {item.type === 'pizza' && 'Hand-tossed dough with premium toppings'}
              {item.type === 'chicken' && 'Crispy golden chicken with special seasoning'}
              {item.type === 'pasta' && 'Al dente pasta with rich sauce'}
            </p>
            <div className="base-price">Base Price: {item.price.toFixed(2)} DT</div>
          </div>
        </section>

        <div className="customization-sections">
          <section className="customization-section">
            <h3 className="section-title">📏 Select Size</h3>
            <div className="size-options">
              {customizationOptions.sizes.map(size => (
                <button
                  key={size.id}
                  className={`size-option ${selectedOptions.size === size.id ? 'selected' : ''}`}
                  onClick={() => handleOptionChange('size', size.id)}
                >
                  <span className="size-name">{size.name}</span>
                  <span className="size-price">
                    {size.price > 0 ? `+${size.price.toFixed(2)} DT` : 'No extra charge'}
                  </span>
                </button>
              ))}
            </div>
          </section>

          {customizationOptions.sauces[item.type]?.length > 0 && (
            <section className="customization-section">
              <h3 className="section-title">🥫 Add Sauce</h3>
              <div className="sauce-options">
                {customizationOptions.sauces[item.type].map(sauce => (
                  <div
                    key={sauce.id}
                    className={`sauce-option ${selectedOptions.sauce === sauce.id ? 'selected' : ''}`}
                    onClick={() => handleOptionChange('sauce', sauce.id)}
                  >
                    <span className="sauce-icon">{sauce.icon}</span>
                    <span className="sauce-name">{sauce.name}</span>
                    <span className="sauce-price">+{sauce.price.toFixed(2)} DT</span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {customizationOptions.extras[item.type]?.length > 0 && (
            <section className="customization-section">
              <h3 className="section-title">✨ Add Extras</h3>
              <div className="extras-grid">
                {customizationOptions.extras[item.type].map(extra => (
                  <div
                    key={extra.id}
                    className={`extra-option ${selectedOptions.extras.includes(extra.id) ? 'selected' : ''}`}
                    onClick={() => handleOptionChange('extras', extra.id)}
                  >
                    <span className="extra-icon">{extra.icon}</span>
                    <span className="extra-name">{extra.name}</span>
                    <span className="extra-price">+{extra.price.toFixed(2)} DT</span>
                  </div>
                ))}
              </div>
            </section>
          )}

          <section className="customization-section">
            <h3 className="section-title">✏️ Special Instructions</h3>
            <textarea
              className="instructions-input"
              placeholder="Any special requests?"
              value={selectedOptions.specialInstructions}
              onChange={(e) => handleOptionChange('specialInstructions', e.target.value)}
            />
          </section>

          <section className="customization-section quantity-section">
            <h3 className="section-title">Quantity</h3>
            <div className="quantity-selector">
              <button className="quantity-btn" onClick={() => setQuantity(q => Math.max(1, q - 1))}>
                <FiMinus />
              </button>
              <span className="quantity-value">{quantity}</span>
              <button className="quantity-btn" onClick={() => setQuantity(q => q + 1)}>
                <FiPlus />
              </button>
            </div>
          </section>
        </div>
      </main>

      <footer className="order-summary-footer">
        <div className="summary-details">
          <div className="total-price">
            <span>Total:</span>
            <span className="price">{calculateTotal().toFixed(2)} DT</span>
          </div>
          <button className="confirm-order-btn" onClick={handleAddToCart}>
            {isLoggedIn ? `Add to Cart • ${calculateTotal().toFixed(2)} DT` : 'Login to Order'}
          </button>
        </div>
      </footer>
    </div>
  );
}

export default OrderPage;
