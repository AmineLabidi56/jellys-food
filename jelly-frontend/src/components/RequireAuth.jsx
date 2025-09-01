// src/components/RequireAuth.jsx
import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from './AuthContext';

const RequireAuth = ({ children, adminOnly = false }) => {
  const { user } = useAuth() || {};
  const location = useLocation();

  // Check localStorage as fallback in case context isn't available
  const localStorageUser = JSON.parse(localStorage.getItem('user'));

  // Use context user if available, otherwise fallback to localStorage
  const currentUser = user || localStorageUser;

  // If not logged in, redirect to login and save where they wanted to go
  if (!currentUser) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  // If admin-only route and user is not admin, redirect to home
  if (adminOnly && !currentUser.isAdmin) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default RequireAuth;