import React from 'react';

function Footer() {
  return (
    <footer className="food-footer">
      <div className="footer-content">
        <div className="footer-section">
          <img src="/logo.png" alt="Jelly's Food" className="footer-logo" />
          <div className="social-links">
            <a href="#"><img src="/Instagram.png" alt="Instagram" /></a>
            <a href="#"><img src="/Facebook.png" alt="Facebook" /></a>
            <a href="#"><img src="/Linkedin.png" alt="Twitter" /></a>
          </div>
        </div>

        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="#">Menu</a></li>
            <li><a href="#">Locations</a></li>
            <li><a href="#">Careers</a></li>
            <li><a href="#">Gift Cards</a></li>
          </ul>
        </div>

        <div className="footer-section" id="footer-contact">
          <h3>Contact Us</h3>
          <ul>
            <li>123 Flavor Street</li>
            <li>Laouina, Tunis 2045</li>
            <li>(216) 123-4567</li>
            <li>hello@jellys.com</li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Newsletter</h3>
          <p>Subscribe for deals and updates</p>
          <form className="newsletter-form">
            <input type="email" placeholder="Your email" />
            <button type="submit">Subscribe</button>
          </form>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Jelly's Food. All rights reserved.</p>
        <div className="legal-links">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
          <a href="#">Accessibility</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;