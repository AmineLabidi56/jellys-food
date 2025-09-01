import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Hero() {
  const navigate = useNavigate();
  const [promo, setPromo] = useState(null);

  useEffect(() => {
    const fetchPromo = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/promos/page/home');
        const data = await res.json();
        if (res.ok) setPromo(data);
      } catch (err) {
        console.error('Failed to fetch homepage promo:', err);
      }
    };

    fetchPromo();
  }, []);

  return (
    <section
      className="hero"
      style={{
        backgroundImage: `url(${promo?.bannerImage || '/default-hero-banner.png'})`,
      }}
    >
      <div className="overlay"></div>
      <div className="hero-content">
        <p className="tagline">{promo?.subtitle || 'Crispy, Every Bite Taste'}</p>
        <h1 className="title" dangerouslySetInnerHTML={{ __html: promo?.title || 'HOT SPICY<br />BEEF<br />BURGER' }} />
        <p className="price-label">
          {promo?.priceText || 'Limited Offer'} /{' '}
          <span className="price">{promo?.price || '14.99'} DT</span>
        </p>
        <button
          className="order-btn"
          onClick={() => navigate(promo?.orderPage || '/burgers')}
        >
          🍔 Order Now
        </button>
      </div>
    </section>
  );
}

export default Hero;
