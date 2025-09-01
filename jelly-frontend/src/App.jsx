// src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './components/CartContext';
import { AuthProvider } from './components/AuthContext';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PopularItems from './components/PopularItems';
import QualityService from './components/QualityService';
import DeliveryHighlight from './components/DeliveryHighlight';
import BestDeal from './components/BestDeal';
import SalesBoost from './components/SalesBoost';
import Footer from './components/Footer';
import BurgerPage from './components/BurgerPage';
import PastaPage from './components/PastaPage';
import ChickenPage from './components/ChickenPage';
import PizzaPage from './components/PizzaPage';
import OrderPage from './components/OrderPage';
import CartPage from './components/CartPage';
import SignUpPage from './components/SignUpPage';
import LoginPage from './components/LoginPage';
import AboutUsPage from './components/AboutUsPage';
import OrderHistory from './components/OrderHistory';
import RequireAuth from './components/RequireAuth';
import MyOrders from './components/MyOrders';
import OrderSuccess from './components/OrderSuccess';
import AdminPanel from './components/AdminPanel';
import AdminOrdersPage from './components/AdminOrdersPage';

import './App.css';

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <div className="app">
            <Navbar />
            <Routes>
              <Route
                path="/"
                element={
                  <>
                    <Hero />
                    <PopularItems />
                    <QualityService />
                    <DeliveryHighlight />
                    <BestDeal />
                    <SalesBoost />
                  </>
                }
              />
              <Route path="/burgers" element={<BurgerPage />} />
              <Route path="/pasta" element={<PastaPage />} />
              <Route path="/chicken" element={<ChickenPage />} />
              <Route path="/pizza" element={<PizzaPage />} />
              <Route
                path="/order"
                element={
                  <RequireAuth>
                    <OrderPage />
                  </RequireAuth>
                }
              />
              <Route
                path="/cart"
                element={
                  <RequireAuth>
                    <CartPage />
                  </RequireAuth>
                }
              />
              <Route
                path="/orders"
                element={
                  <RequireAuth>
                    <OrderHistory />
                  </RequireAuth>
                }
              />
              <Route path="/myorders" element={<MyOrders />} />
              <Route path="/admin" element={<AdminPanel />} />
              <Route path="/admin/orders" element={<AdminOrdersPage />} />
              <Route path="/admin/promos" element={<AdminPanel activeTab="promos" />} />
              <Route path="/about" element={<AboutUsPage />} />
              <Route path="/signup" element={<SignUpPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/order-success" element={<OrderSuccess />} />
              <Route
                path="*"
                element={
                  <div className="not-found">
                    <h1>404 - Page Not Found</h1>
                    <p>The page you're looking for doesn't exist.</p>
                  </div>
                }
              />
            </Routes>
            <Footer />
          </div>
        </Router>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
