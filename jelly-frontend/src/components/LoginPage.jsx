// src/components/LoginPage.jsx
import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from './AuthContext';

const LoginPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, login } = useAuth() || {};

  const from = location.state?.from || '/';

  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      if (from === '/order') {
        const pendingItem = localStorage.getItem('pendingItem');
        if (pendingItem) {
          const item = JSON.parse(pendingItem);
          localStorage.removeItem('pendingItem');
          navigate('/order', { state: { item } });
          return;
        }
      }
      navigate(from, { replace: true });
    }
  }, [user, from, navigate]);

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!form.email || !form.password) {
      setError('Email and password are required.');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('http://localhost:5000/api/users/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || 'Login failed');
      }

      if (!data.token || !data._id) {
        throw new Error('Invalid server response');
      }

      // Save user info with fullName as name, convert isAdmin to boolean
      const userData = {
        _id: data._id,
        name: data.fullName || data.name || "User",
        email: data.email,
        isAdmin: data.isAdmin === "true" || data.isAdmin === true,
      };

      localStorage.setItem('user', JSON.stringify(userData));
      localStorage.setItem('authToken', data.token);

      if (typeof login === 'function') {
        login(userData, data.token);
      }

      // Redirect handled by useEffect on user state change
    } catch (err) {
      setError(err.message || 'Login failed. Please try again.');
      console.error('Login error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="signup-page">
      <div className="signup-form-container">
        <h2 className="signup-title">Welcome Back</h2>
        <p className="signup-subtitle">Login to your Jelly's Food account</p>

        <form className="signup-form" onSubmit={handleSubmit}>
          <input
            name="email"
            type="email"
            placeholder="Email Address"
            required
            value={form.email}
            onChange={handleChange}
            disabled={loading}
          />
          <input
            name="password"
            type="password"
            placeholder="Password"
            required
            value={form.password}
            onChange={handleChange}
            disabled={loading}
          />
          <button type="submit" disabled={loading}>
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        {error && <p style={{ color: 'salmon', marginTop: '10px' }}>{error}</p>}

        <p className="login-link">
          Don't have an account? <Link to="/signup">Sign Up</Link>
        </p>
        <p className="login-link">
          <Link to="/forgot-password">Forgot password?</Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
