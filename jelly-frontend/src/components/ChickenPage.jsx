import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from './AuthContext';

function ChickenPage() {
  const navigate = useNavigate();
  const { isLoggedIn } = useAuth();

  const [chickenItems, setChickenItems] = useState([]);
  const [promo, setPromo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch chicken items
  useEffect(() => {
    const fetchChicken = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/products/category/chicken');
        if (!res.ok) throw new Error('Failed to fetch chicken items');
        const data = await res.json();

        setChickenItems(data.map((item, idx) => ({
          id: item._id,
          name: item.name,
          price: item.price,
          originalPrice: item.originalPrice || item.price,
          image: item.image || '/chicken1.png',
          stars: Math.min(5, Math.max(0, Math.round(item.rating || 0))),
          position: ['top-left', 'middle', 'top-right', 'bottom-left', 'bottom-right'][idx % 5],
          specialOffer: idx === 1 ? 'HOT DEAL' : null,
        })));
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchChicken();
  }, []);

  // Fetch promo for chicken page
  useEffect(() => {
    const fetchPromo = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/promos/page/chicken');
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
  const handleOrderClick = (item) => {
    const selectedItem = {
      name: item.name,
      price: item.price,
      image: item.image,
      type: 'chicken',
    };

    if (!isLoggedIn) {
      localStorage.setItem('pendingItem', JSON.stringify(selectedItem));
      navigate('/login', { state: { from: '/order' } });
    } else {
      navigate('/order', { state: { item: selectedItem } });
    }
  };

  // Handle ordering from hero section
  const handleHeroOrderClick = () => {
    const heroItem = {
      name: promo?.title || 'SIZZLING CHICKEN',
      price: promo ? parseFloat(promo.price) : 12.99,
      image: promo?.bannerImage || '/chickenbanner.png',
      type: 'chicken',
    };

    if (!isLoggedIn) {
      localStorage.setItem('pendingItem', JSON.stringify(heroItem));
      navigate('/login', { state: { from: '/order' } });
    } else {
      navigate('/order', { state: { item: heroItem } });
    }
  };

  if (loading) return (
    <div className="loading-overlay">
      <div className="loading-spinner"></div>
      <p>Loading chicken items...</p>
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
        className="hero burger-hero"
        style={{ backgroundImage: `url(${promo?.bannerImage || '/chickenbanner.png'})` }}
      >
        <div className="overlay"></div>
        <div className="hero-content">
          <p className="tagline">{promo?.subtitle || 'Bold. Crispy. Irresistible.'}</p>
          <h1 className="title">{promo?.title || 'SIZZLING\nCHICKEN'}</h1>
          <p className="price-label">
            {promo?.priceText || 'Limited Offer'} / <span className="price">{promo?.price || '12.99'} DT</span>
          </p>
          <button className="order-btn flash-sale-btn" onClick={handleHeroOrderClick}>
            Order Now
          </button>
        </div>
      </section>

      <h2 className="quality-title">
        <span className="lighter">Savory</span> <span>Chicken</span>{' '}
        <span className="lighter">Made</span> <span>Right</span>{' '}
        <span className="highlight">Here.</span>
      </h2>
      <div className="separator-line"></div>
      <h1 className="title" style={{ marginTop: '50px', color: '#F7F4E2' }}>
        Our Chicken Dishes
      </h1>

      <div className="container">
        {chickenItems.map(item => (
          <div key={item.id} className={`offer-card ${item.position}`}>
            {item.position === 'middle' ? (
              <>
                <img src={item.image} alt={item.name} className="middle-burger-image" />
                <div className="middle-content">
                  {item.specialOffer && <div className="special-offer">{item.specialOffer}</div>}
                  <h2 className="offer-name">{item.name}</h2>
                  <div className="stars" data-stars={item.stars}>
                    {[1, 2, 3, 4, 5].map(value => (
                      <span
                        key={value}
                        className={`star ${value <= item.stars ? 'selected' : ''}`}
                        data-value={value}
                      >
                        ★
                      </span>
                    ))}
                  </div>
                  <div className="price-container">
                    <span className="offer-price">{item.price.toFixed(2)} DT</span>
                    {item.originalPrice > item.price && (
                      <span className="original-price">{item.originalPrice.toFixed(2)} DT</span>
                    )}
                  </div>
                  <button className="choice-button" onClick={() => handleOrderClick(item)}>
                    ORDER NOW
                  </button>
                </div>
              </>
            ) : (
              <>
                <img
                  src={item.image}
                  alt={item.name}
                  className={item.position.includes('top') ? 'top-image' : 'side-image'}
                />
                <div className="side-text">
                  <h2 className="offer-name">{item.name}</h2>
                  <div className="stars" data-stars={item.stars}>
                    {[1, 2, 3, 4, 5].map(value => (
                      <span
                        key={value}
                        className={`star ${value <= item.stars ? 'selected' : ''}`}
                        data-value={value}
                      >
                        ★
                      </span>
                    ))}
                  </div>
                  <div className="price-container">
                    <span className="offer-price">{item.price.toFixed(2)} DT</span>
                    {item.originalPrice > item.price && (
                      <span className="original-price">{item.originalPrice.toFixed(2)} DT</span>
                    )}
                  </div>
                  <button className="choice-button" onClick={() => handleOrderClick(item)}>
                    ORDER NOW
                  </button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>

      <div className="follow-section">
        <img src="/instaicon.png" alt="Instagram Icon" className="insta-icon" />
        <h2 className="follow-title">Follow Jelly's Food</h2>
        <p className="follow-subtitle">Join our community to inspire your desires</p>
      </div>

      <img src="/12.png" alt="Top of footer decoration" className="footer-deco-image" />
    </div>
  );
}

export default ChickenPage;
