import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from './CartContext';
import { useAuth } from './AuthContext';

function Navbar() {
  const { totalItems } = useCart();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="navbar">
      <Link to="/" className="logo">
        <img src="/logo.png" alt="Jelly's Food Logo" />
        <span>Jelly's Food</span>
      </Link>

      <nav className="nav-links">
        <Link to="/burgers" className="nav-link">Burgers</Link>
        <Link to="/pizza" className="nav-link">Pizza</Link>
        <Link to="/pasta" className="nav-link">Pasta</Link>
        <Link to="/chicken" className="nav-link">Chicken</Link>
        {user && (
          <Link to="/myorders" className="nav-link">My Orders</Link>
        )}
        {user?.isAdmin && (
          <Link to="/admin" className="nav-link">Admin</Link>
        )}
      </nav>

      <div className="nav-right">
        <Link to="/cart" className="cart-link">
          <svg className="cart-icon" viewBox="0 0 24 24">
            <path d="M17,18C15.89,18 15,18.89 15,20A2,2 0 0,0 17,22A2,2 0 0,0 19,20C19,18.89 18.1,18 17,18M1,2V4H3L6.6,11.59L5.24,14.04C5.09,14.32 5,14.65 5,15A2,2 0 0,0 7,17H19V15H7.42A0.25,0.25 0 0,1 7.17,14.75C7.17,14.7 7.18,14.66 7.2,14.63L8.1,13H15.55C16.3,13 16.96,12.58 17.3,11.97L20.88,5.5C20.95,5.34 21,5.17 21,5A1,1 0 0,0 20,4H5.21L4.27,2M7,18C5.89,18 5,18.89 5,20A2,2 0 0,0 7,22A2,2 0 0,0 9,20C9,18.89 8.1,18 7,18Z" />
          </svg>
          {totalItems > 0 && <span className="cart-count">{totalItems}</span>}
        </Link>

        {user ? (
          <div className="user-section" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ color: '#F7F4E2' }}>Hi, {user.fullName?.split(' ')[0]}</span>
            <img
              src="/profile.png"
              alt="Logout"
              className="profile-icon"
              title="Click to logout"
              onClick={handleLogout}
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                cursor: 'pointer'
              }}
            />
          </div>
        ) : (
          <>
            <button className="signup-btn" onClick={() => navigate('/signup')}>
              Sign Up
            </button>
            <button className="login-btn" onClick={() => navigate('/login')} style={{ marginLeft: '8px' }}>
              Login
            </button>
          </>
        )}
      </div>
    </header>
  );
}

export default Navbar;
