import React from 'react';
import { Link } from 'react-router-dom';

function QualityService() {
  return (
    <section className="quality-service">
      <img src="/12.png" alt="Food Quality Banner" className="quality-image" />
      <div className="quality-content">
        <div className="quality-heading">
          <h2 className="quality-title">
            Where Quality Meet Excellent <span className="highlight">Service.</span>
          </h2>
          <Link to="/about" className="about-btn">More About Us</Link>
        </div>
      </div>
    </section>
  );
}

export default QualityService;