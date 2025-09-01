import React from 'react';

function SalesBoost() {
  const scrollToFooter = () => {
    const footer = document.getElementById('footer-contact');
    if (footer) {
      footer.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="sales-boost-section">
      <div className="sales-boost-container">
        <div className="sales-content">
          <p className="boost-tagline">Boost Your Sales</p>
          <h2 className="boost-title">Let Us Handle Delivery</h2>
          <p className="boost-description">
            We'll Take Care Of The Logistics, While You Focus On Running 
            Your Business.
          </p>
          <button className="contact-btn" onClick={scrollToFooter}>
            CONTACT US
          </button>
        </div>
        <div className="sales-image-wrapper">
          <img 
            src="/bag.png" 
            alt="Delivery service" 
            className="sales-image" 
          />
        </div>
      </div>
      <div className="separator-line"></div>
      <div className="additional-image-container">
        <img 
          src="/infos1.png" 
          alt="Additional information" 
          className="additional-image"
        />
      </div>
    </section>
  );
}

export default SalesBoost;