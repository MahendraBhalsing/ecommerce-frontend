import { createContext, useContext, useState } from 'react';
import { api, isDemoMode } from './api.js';

const StoreContext = createContext(null);
export const useStore = () => useContext(StoreContext);

export function StoreProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('user')); } catch { return null; }
  });
  // Local cart — used in demo mode, and as instant UI state otherwise.
  const [cart, setCart] = useState(() => {
    try { return JSON.parse(localStorage.getItem('demoCart')) || []; } catch { return []; }
  });
  const [orders, setOrders] = useState(() => {
    try { return JSON.parse(localStorage.getItem('demoOrders')) || []; } catch { return []; }
  });

  const saveCart = (next) => { setCart(next); localStorage.setItem('demoCart', JSON.stringify(next)); };

  const login = (data) => {
    localStorage.setItem('token', data.token);
    const u = { name: data.name, email: data.email, roles: data.roles || [] };
    localStorage.setItem('user', JSON.stringify(u));
    setUser(u);
  };
  const logout = () => {
    localStorage.removeItem('token'); localStorage.removeItem('user'); setUser(null);
  };

  const addToCart = async (product, quantity = 1) => {
    const existing = cart.find((i) => i.productId === product.id);
    const next = existing
      ? cart.map((i) => i.productId === product.id ? { ...i, quantity: i.quantity + quantity } : i)
      : [...cart, { productId: product.id, productName: product.name, unitPrice: product.price, quantity, emoji: product.emoji }];
    saveCart(next);
    if (!isDemoMode() && localStorage.getItem('token')) {
      try { await api.post('/api/cart/items', { productId: product.id, quantity }); } catch { /* local cart already updated */ }
    }
  };

  const updateQty = (productId, quantity) => {
    if (quantity < 1) return removeFromCart(productId);
    saveCart(cart.map((i) => i.productId === productId ? { ...i, quantity } : i));
  };
  const removeFromCart = (productId) => saveCart(cart.filter((i) => i.productId !== productId));

  const placeOrder = async () => {
    const totalAmount = cart.reduce((s, i) => s + i.unitPrice * i.quantity, 0);
    let order = { id: Date.now(), status: 'PLACED', totalAmount, createdAt: new Date().toISOString(), items: cart };
    if (!isDemoMode() && localStorage.getItem('token')) {
      try { const { data } = await api.post('/api/orders'); order = data; } catch { /* keep local order */ }
    }
    const next = [order, ...orders];
    setOrders(next); localStorage.setItem('demoOrders', JSON.stringify(next));
    saveCart([]);
    return order;
  };

  const cartCount = cart.reduce((s, i) => s + i.quantity, 0);
  const cartTotal = cart.reduce((s, i) => s + i.unitPrice * i.quantity, 0);

  return (
    <StoreContext.Provider value={{ user, login, logout, cart, cartCount, cartTotal, addToCart, updateQty, removeFromCart, orders, placeOrder }}>
      {children}
    </StoreContext.Provider>
  );
}

export const formatINR = (n) => '₹' + Number(n || 0).toLocaleString('en-IN', { maximumFractionDigits: 0 });
