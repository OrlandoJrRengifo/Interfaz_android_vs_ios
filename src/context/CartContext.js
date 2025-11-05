import React, { createContext, useState, useContext } from 'react';
import { Alert } from 'react-native';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  
  const addToCart = (product, designType) => {
    setCart([...cart, product]);
    Alert.alert(
      designType === 'material' ? 'Agregado al carrito' : 'Éxito',
      `${product.name} agregado correctamente`,
      [{ text: 'OK' }]
    );
  };
  
  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId));
  };
  
  const clearCart = () => {
    setCart([]);
  };
  
  const getCartCount = () => cart.length;
  
  const getCartTotal = () => {
    return cart.reduce((total, item) => total + item.price, 0);
  };
  
  return (
    <CartContext.Provider 
      value={{ 
        cart,
        addToCart,
        removeFromCart,
        clearCart,
        getCartCount,
        getCartTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart debe usarse dentro de CartProvider');
  }
  return context;
};