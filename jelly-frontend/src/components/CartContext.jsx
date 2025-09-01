import React, { createContext, useState, useContext, useEffect } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [promoCode, setPromoCode] = useState('');
  const [discount, setDiscount] = useState(0);

  // Load from localStorage
  useEffect(() => {
    const savedCart = localStorage.getItem('jellyCart');
    if (savedCart) {
      setCartItems(JSON.parse(savedCart));
    }

    const savedPromo = localStorage.getItem('jellyPromo');
    if (savedPromo) {
      const { code, discount } = JSON.parse(savedPromo);
      setPromoCode(code);
      setDiscount(discount);
    }
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem('jellyCart', JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem('jellyPromo', JSON.stringify({ code: promoCode, discount }));
  }, [promoCode, discount]);

  const addToCart = (newItem) => {
    setCartItems(prevItems => {
      // Check for existing item with same options
      const existingIndex = prevItems.findIndex(item => 
        item.name === newItem.name &&
        JSON.stringify(item.selectedOptions) === JSON.stringify(newItem.selectedOptions)
      );

      if (existingIndex >= 0) {
        // Update quantity if exists
        const updated = [...prevItems];
        updated[existingIndex].quantity += newItem.quantity;
        return updated;
      }
      // Add new item
      return [...prevItems, newItem];
    });
  };

  const removeFromCart = (itemId) => {
    setCartItems(prev => prev.filter(item => item.id !== itemId));
  };

  const updateQuantity = (itemId, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(itemId);
      return;
    }
    setCartItems(prev =>
      prev.map(item => 
        item.id === itemId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const clearCart = () => {
    setCartItems([]);
    setPromoCode('');
    setDiscount(0);
    localStorage.removeItem('jellyPromo');
  };

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const totalPrice = Math.max(0, subtotal - discount);

  // ✅ Promo code logic
  const applyPromo = (code) => {
    let promoDiscount = 0;

    if (code === 'SAVE10') promoDiscount = 10;
    else if (code === 'SAVE20') promoDiscount = 20;
    else if (code === 'HALFOFF') promoDiscount = subtotal / 2;
    else promoDiscount = 0;

    setPromoCode(code);
    setDiscount(promoDiscount);
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItems,
        subtotal,
        totalPrice,
        promoCode,
        discount,
        applyPromo
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
