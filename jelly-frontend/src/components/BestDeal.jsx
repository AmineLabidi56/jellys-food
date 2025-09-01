import React from 'react';
import { useNavigate } from 'react-router-dom';

function BestDeal() {
  const navigate = useNavigate();

  return (
    <section className="best-deal">
      <h2 className="deal-title">TODAY'S BEST <span className="deal-word">DEAL</span></h2>
      
      <div className="deal-items">
        <div className="deal-item">
          <img src="/offre1.png" alt="Special offer" className="deal-image" />
          <button 
            className="deal-btn"
            onClick={() => navigate('/burgers')} // Left button goes to Burger page
          >
            ORDER NOW
          </button>
        </div>
        
        <div className="deal-item">
          <img src="/offre2.png" alt="Special offer" className="deal-image" />
          <button 
            className="deal-btn"
            onClick={() => navigate('/pizza')} // Right button goes to Pizza page
          >
            ORDER NOW
          </button>
        </div>
      </div>
      <div className="separator-line"></div>
    </section>
  );
}

export default BestDeal;