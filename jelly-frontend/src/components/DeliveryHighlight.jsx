import React from 'react';

function DeliveryHighlight() {
  const scrollToPopular = () => {
    const popularSection = document.getElementById('popular-items');
    if (popularSection) {
      popularSection.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
      
      // Add temporary highlight effect
      popularSection.style.boxShadow = '0 0 0 2px #DFA63F';
      setTimeout(() => {
        popularSection.style.boxShadow = 'none';
      }, 1000);
    }
  };

  return (
    <section className="delivery-container">
      <div className="delivery-highlight">
        <div className="delivery-content">
          <p className="delivery-tagline">Crispy, Every Bite Taste</p>
          <div className="delivery-phrase">
            <span className="time">30 Minutes Fast</span>
            <span className="delivery-challenge">
              <span className="delivery-word"> Delivery </span>
              <span className="challenge-word"> Challenge</span>
            </span>
          </div>
          <button 
            className="delivery-order-btn"
            onClick={scrollToPopular}
            aria-label="Scroll to popular items"
          >
            Order Now
          </button>
        </div>
        <div className="delivery-image">
          <img src="/biker.png" alt="Fast delivery biker" loading="lazy" />
        </div>
      </div>
    </section>
  );
}

export default DeliveryHighlight;