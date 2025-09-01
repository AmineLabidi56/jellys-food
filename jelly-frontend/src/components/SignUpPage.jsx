import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { saveUser } from '../utils/auth';
import { useAuth } from './AuthContext';

const SignUpPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [form, setForm] = useState({ fullName: '', email: '', password: '' });
  const [error, setError] = useState('');

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      // Register user
      const regRes = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: form.fullName,
          email: form.email.trim().toLowerCase(),
          password: form.password,
        }),
      });

      const regData = await regRes.json();

      if (!regRes.ok) {
        setError(regData.message || 'Registration failed');
        return;
      }

      // Login immediately after successful registration
      const loginRes = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: form.email.trim().toLowerCase(),
          password: form.password,
        }),
      });

      const loginData = await loginRes.json();

      if (!loginRes.ok) {
        setError(loginData.message || 'Login after signup failed');
        return;
      }

      // Save user data locally
      saveUser(loginData);

      // Update global auth context
      if (typeof login === 'function') {
        login(loginData.user, loginData.token);
      }

      // Redirect to home or desired page
      navigate('/');
    } catch (err) {
      setError('Network error');
    }
  };

  return (
    <div className="signup-page">
      <div className="signup-form-container">
        <h2 className="signup-title">Create Your Account</h2>
        <p className="signup-subtitle">Join Jelly's Food and explore deliciousness!</p>

        <form className="signup-form" onSubmit={handleSubmit}>
          <input
            name="fullName"
            type="text"
            placeholder="Full Name"
            required
            value={form.fullName}
            onChange={handleChange}
          />
          <input
            name="email"
            type="email"
            placeholder="Email Address"
            required
            value={form.email}
            onChange={handleChange}
          />
          <input
            name="password"
            type="password"
            placeholder="Password"
            required
            value={form.password}
            onChange={handleChange}
          />
          <button type="submit">Sign Up</button>
        </form>

        {error && <p style={{ color: 'salmon', marginTop: '10px' }}>{error}</p>}

        <p className="login-link">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
};

export default SignUpPage;
