import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from './AuthContext';

function BurgerPage() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const [burgerItems, setBurgerItems] = useState([]);
  const [promo, setPromo] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  // Fetch burgers
  useEffect(() => {
    const fetchBurgers = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/products/category/burger');
        const data = await res.json();
        if (!res.ok) {
          setError(data.message || 'Failed to load burgers');
        } else {
          const normalized = data.map((b, idx) => ({
            id: b._id,
            name: b.name,
            price: b.price,
            originalPrice: b.originalPrice || b.price,
            image: b.image || '/burger.png',
            stars: Math.round(b.rating) || 0,
            type: b.category,
            position: ['top-left', 'middle', 'top-right', 'bottom-left', 'bottom-right'][idx % 5],
            specialOffer: b.isFeatured ? 'BEST OFFER' : '',
          }));
          setBurgerItems(normalized);
        }
      } catch (err) {
        setError('Network error');
      } finally {
        setLoading(false);
      }
    };

    fetchBurgers();
  }, []);

  // Fetch promo for burger page
  useEffect(() => {
    const fetchPromo = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/promos/page/burgers');
        if (!res.ok) throw new Error('Failed to load promo');
        const data = await res.json();
        setPromo(data);
      } catch (err) {
        console.error('Failed to fetch promo:', err);
      }
    };

    fetchPromo();
  }, []);

  // Rating stars interaction logic
  useEffect(() => {
    const updateStars = () => {
      const starsContainers = document.querySelectorAll('.stars');
      starsContainers.forEach((starsContainer) => {
        const stars = starsContainer.querySelectorAll('.star');
        let selectedValue = 0;

        function highlightStars(value) {
          stars.forEach((star) => {
            if (parseInt(star.dataset.value, 10) <= value) {
              star.classList.add('hover');
            } else {
              star.classList.remove('hover');
            }
          });
        }

        function selectStars(value) {
          stars.forEach((star) => {
            if (parseInt(star.dataset.value, 10) <= value) {
              star.classList.add('selected');
            } else {
              star.classList.remove('selected');
            }
          });
        }

        stars.forEach((star) => {
          star.addEventListener('mouseenter', () => {
            highlightStars(parseInt(star.dataset.value, 10));
          });
          star.addEventListener('mouseleave', () => {
            highlightStars(0);
            selectStars(selectedValue);
          });
          star.addEventListener('click', () => {
            selectedValue = parseInt(star.dataset.value, 10);
            selectStars(selectedValue);
          });
        });

        const preset = parseInt(starsContainer.dataset.stars || '0', 10);
        if (preset) selectStars(preset);
      });
    };

    updateStars();
  }, [burgerItems]);

  // Handle ordering a burger
  const handleOrderClick = (burger) => {
    if (user) {
      navigate('/order', {
        state: {
          item: {
            name: burger.name,
            price: burger.price,
            image: burger.image,
            type: 'burger',
          },
        },
      });
    } else {
      localStorage.setItem(
        'pendingItem',
        JSON.stringify({
          name: burger.name,
          price: burger.price,
          image: burger.image,
          type: 'burger',
        })
      );
      navigate('/login', { state: { from: '/order' } });
    }
  };

  // Handle ordering from hero section
  const handleHeroOrderClick = () => {
    const heroItem = {
      name: promo?.title || "DOWNTOWN'S BURGER",
      price: promo ? parseFloat(promo.price) : 14.99,
      image: promo?.bannerImage || '/burgerbanner.png',
      type: 'burger',
    };

    if (user) {
      navigate('/order', { state: { item: heroItem } });
    } else {
      localStorage.setItem('pendingItem', JSON.stringify(heroItem));
      navigate('/login', { state: { from: '/order' } });
    }
  };

  if (loading) {
    return (
      <div className="category-page">
        <p>Loading burgers...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="category-page">
        <p style={{ color: 'salmon' }}>Error: {error}</p>
        <button onClick={() => window.location.reload()}>Retry</button>
      </div>
    );
  }

  return (
    <div className="category-page">
      {/* Hero Section */}
      <section
        className="hero burger-hero"
        style={{ backgroundImage: `url(${promo?.bannerImage || '/burgerbanner.png'})` }}
      >
        <div className="overlay"></div>
        <div className="hero-content">
          <p className="tagline">{promo?.subtitle || 'Crispy, Every Bite Taste'}</p>
          <h1 className="title">{promo?.title || "DOWNTOWN'S BURGER"}</h1>
          <p className="price-label">
            {promo?.priceText || 'Limited Offer'} / <span className="price">{promo?.price || '14.99'} DT</span>
          </p>
          <button className="order-btn flash-sale-btn" onClick={handleHeroOrderClick}>
            Order Now
          </button>
        </div>
      </section>

      {/* Custom Offer Cards Section */}
      <h2 className="quality-title">
        <span className="lighter">Where</span> <span>Quality</span>{' '}
        <span className="lighter">Meet</span> <span>Excellent</span>{' '}
        <span className="highlight">Service.</span>
      </h2>
      <div className="separator-line"></div>
      <h1 className="title" style={{ marginTop: '50px', color: '#F7F4E2' }}>
        Our Burger Selection
      </h1>

      <div className="container">
        {burgerItems.map((burger) => (
          <div key={burger.id} className={`offer-card ${burger.position}`}>
            {burger.position === 'middle' ? (
              <>
                <img src={burger.image} alt={burger.name} className="middle-burger-image" />
                <div className="middle-content">
                  {burger.specialOffer && <div className="special-offer">{burger.specialOffer}</div>}
                  <h2 className="offer-name">{burger.name}</h2>
                  <div className="stars" data-stars={burger.stars || 0}>
                    {[1, 2, 3, 4, 5].map((value) => (
                      <span key={value} className="star" data-value={value}>
                        ★
                      </span>
                    ))}
                  </div>
                  <div className="price-container">
                    <span className="offer-price">{burger.price.toFixed(2)}DT</span>
                    <span className="original-price">{burger.originalPrice.toFixed(2)}DT</span>
                  </div>
                  <button className="choice-button" onClick={() => handleOrderClick(burger)}>
                    ORDER NOW
                  </button>
                </div>
              </>
            ) : (
              <>
                <img
                  src={burger.image}
                  alt={burger.name}
                  className={burger.position.includes('top') ? 'top-image' : 'side-image'}
                />
                <div className="side-text">
                  <h2 className="offer-name">{burger.name}</h2>
                  <div className="stars" data-stars={burger.stars || 0}>
                    {[1, 2, 3, 4, 5].map((value) => (
                      <span key={value} className="star" data-value={value}>
                        ★
                      </span>
                    ))}
                  </div>
                  <div className="price-container">
                    <span className="offer-price">{burger.price.toFixed(2)}DT</span>
                    <span className="original-price">{burger.originalPrice.toFixed(2)}DT</span>
                  </div>
                  <button className="choice-button" onClick={() => handleOrderClick(burger)}>
                    ORDER NOW
                  </button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>

      {/* Follow Section */}
      <div className="follow-section">
        <img src="/instaicon.png" alt="Instagram Icon" className="insta-icon" />
        <h2 className="follow-title">Follow Jelly's Food</h2>
        <p className="follow-subtitle">Join our community to inspire your desires</p>
      </div>

      {/* Decorative image before footer */}
      <img src="/12.png" alt="Top of footer decoration" className="footer-deco-image" />
    </div>
  );
}

export default BurgerPage;
