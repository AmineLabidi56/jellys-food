import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from './AuthContext'; // Make sure this is imported

function PizzaPage() {
  const navigate = useNavigate();
  const { isLoggedIn } = useAuth(); // <-- for checking login status
  const [pizzaItems, setPizzaItems] = useState([]);
  const [promo, setPromo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch pizza items
  useEffect(() => {
    const fetchPizza = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/products/category/pizza');
        if (!res.ok) throw new Error('Failed to fetch pizza items');
        const data = await res.json();

        setPizzaItems(data.map(item => ({
          id: item._id,
          name: item.name,
          price: item.price,
          originalPrice: item.originalPrice || item.price,
          image: item.image || '/pizza1.png',
          stars: Math.min(5, Math.max(0, Math.round(item.rating || 0))),
          discount: item.discount || '',
        })));
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPizza();
  }, []);

  // Fetch promo for pizza page
  useEffect(() => {
    const fetchPromo = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/promos/page/pizza');
        if (!res.ok) throw new Error('Failed to load promo');
        const data = await res.json();
        setPromo(data);
      } catch (err) {
        console.error('Failed to fetch promo:', err);
      }
    };

    fetchPromo();
  }, []);

  // Handle ordering an item
  const handleOrderClick = (pizza) => {
    const selectedItem = {
      name: pizza.name,
      price: pizza.price,
      image: pizza.image,
      type: 'pizza',
    };

    if (isLoggedIn) {
      navigate('/order', { state: { item: selectedItem } });
    } else {
      localStorage.setItem('pendingItem', JSON.stringify(selectedItem));
      navigate('/login', { state: { from: '/order' } });
    }
  };

  // Handle order from hero section button
  const handleHeroOrderClick = () => {
    const heroItem = {
      name: promo?.title || 'Pizza',
      price: promo ? parseFloat(promo.price) : 14.99,
      image: promo?.bannerImage || '/pizza1.png',
      type: 'pizza',
    };

    if (isLoggedIn) {
      navigate('/order', { state: { item: heroItem } });
    } else {
      localStorage.setItem('pendingItem', JSON.stringify(heroItem));
      navigate('/login', { state: { from: '/order' } });
    }
  };

  if (loading) return (
    <div className="loading-overlay">
      <div className="loading-spinner"></div>
      <p>Loading pizzas...</p>
    </div>
  );

  if (error) return (
    <div className="error-message">
      <p>Error: {error}</p>
      <button onClick={() => window.location.reload()}>Try Again</button>
    </div>
  );

  return (
    <div className="category-page">
      <section
        className="hero pizza-hero"
        style={{ backgroundImage: `url(${promo?.bannerImage || '/pizzabanner.png'})` }}
      >
        <div className="overlay"></div>
        <div className="hero-content">
          <p className="tagline">{promo?.subtitle || 'Delicious, Every Bite Taste'}</p>
          <h1 className="title">{promo?.title || 'AUTHENTIC\nPIZZA\nSELECTION'}</h1>
          <p className="price-label">
            {promo?.priceText || 'Starting From'} / <span className="price">{promo?.price || '14.99'} DT</span>
          </p>
          <button className="order-btn flash-sale-btn" onClick={handleHeroOrderClick}>
            Order Now
          </button>
        </div>
      </section>

      <h2 className="quality-title">
        <span className="lighter">Where</span> <span>Quality</span> <span className="lighter">Meet</span> <span>Excellent</span> <span className="highlight">Service.</span>
      </h2>
      <div className="separator-line"></div>
      <h1 className="title" style={{ marginTop: '50px', color: '#F7F4E2' }}>Best Pizza Offers</h1>

      <section className="flash-sale-section">
        <div className="flash-sale-banner">
          <h1 className="flash-sale-title">Flash Sale</h1>
          <p className="flash-sale-subtext">Hurry Up!! Limited Time Offer</p>
        </div>

        <div className="flash-sale-cards">
          {pizzaItems.map((pizza) => (
            <div key={pizza.id} className="flash-sale-card">
              <div className="card-image">
                <img src={pizza.image} alt={pizza.name} />
                {pizza.discount && (
                  <span className="discount-badge">-{pizza.discount}</span>
                )}
              </div>
              <div className="card-content">
                <div className="stars" data-stars={pizza.stars}>
                  {[1, 2, 3, 4, 5].map((value) => (
                    <span
                      key={value}
                      className={`star ${value <= pizza.stars ? 'selected' : ''}`}
                      data-value={value}
                    >
                      ★
                    </span>
                  ))}
                </div>
                <h3 className="offer-name">{pizza.name}</h3>
                <div className="price-container">
                  <span className="offer-price">{pizza.price.toFixed(2)} DT</span>
                  {pizza.originalPrice > pizza.price && (
                    <span className="original-price">{pizza.originalPrice.toFixed(2)} DT</span>
                  )}
                </div>
                <button
                  className="choice-button"
                  onClick={() => handleOrderClick(pizza)}
                >
                  Order Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="follow-section">
        <img src="/instaicon.png" alt="Instagram Icon" className="insta-icon" />
        <h2 className="follow-title">Follow Jelly's Food</h2>
        <p className="follow-subtitle">Join our community to inspire your desires</p>
      </div>

      <img src="/14.png" alt="Pizza Banner Top Footer" className="footer-top-banner" />
    </div>
  );
}

export default PizzaPage;
