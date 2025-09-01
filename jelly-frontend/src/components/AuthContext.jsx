import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const storedUser = localStorage.getItem('user');
      return storedUser ? JSON.parse(storedUser) : null;
    } catch {
      return null;
    }
  });

  const [token, setToken] = useState(() => localStorage.getItem('authToken') || '');

  const login = (userData, jwtToken) => {
    if (!userData || !jwtToken) {
      console.error('Invalid login data');
      return;
    }

    setUser(userData);
    setToken(jwtToken);
    localStorage.setItem('authToken', jwtToken);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    setToken('');
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
  };

  const isAdmin = () => {
    return user?.isAdmin || false;
  };

  useEffect(() => {
    const handleStorageChange = (e) => {
      if (e.key === 'authToken' || e.key === 'user') {
        const storedToken = localStorage.getItem('authToken') || '';
        const storedUser = JSON.parse(localStorage.getItem('user') || 'null');
        setToken(storedToken);
        setUser(storedUser);
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  return (
    <AuthContext.Provider 
      value={{ 
        user, 
        token, 
        login, 
        logout, 
        isLoggedIn: !!user,
        isAdmin: isAdmin()
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};