import { createContext, useContext, useState, useMemo, useCallback } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cart, setCart] = useLocalStorage('bookmarket_cart', []);

  const addToCart = useCallback((book) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === book.id);
      if (existing) {
        return prev.map(item =>
          item.id === book.id ? { ...item, qty: (item.qty || 1) + 1 } : item
        );
      }
      return [...prev, { id: book.id, title: book.title, author: book.author, price: book.price, isbn: book.isbn, qty: 1 }];
    });
  }, [setCart]);

  const removeFromCart = useCallback((bookId) => {
    setCart(prev => prev.filter(item => item.id !== bookId));
  }, [setCart]);

  const updateQty = useCallback((bookId, delta) => {
    setCart(prev => prev.map(item => {
      if (item.id !== bookId) return item;
      const newQty = (item.qty || 1) + delta;
      return newQty < 1 ? item : { ...item, qty: newQty };
    }));
  }, [setCart]);

  const clearCart = useCallback(() => {
    setCart([]);
  }, [setCart]);

  const cartCount = useMemo(() =>
    cart.reduce((sum, item) => sum + (item.qty || 1), 0),
    [cart]
  );

  const cartTotal = useMemo(() =>
    cart.reduce((sum, item) => sum + item.price * (item.qty || 1), 0),
    [cart]
  );

  const value = useMemo(() => ({
    cart,
    addToCart,
    removeFromCart,
    updateQty,
    clearCart,
    cartCount,
    cartTotal,
  }), [cart, addToCart, removeFromCart, updateQty, clearCart, cartCount, cartTotal]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
