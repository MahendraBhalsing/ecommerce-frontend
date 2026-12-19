import { HashRouter, Routes, Route, Link, NavLink } from 'react-router-dom';
import { StoreProvider, useStore } from './context.jsx';
import Home from './pages/Home.jsx';
import ProductDetail from './pages/ProductDetail.jsx';
import { Login, Register } from './pages/Auth.jsx';
import Cart from './pages/Cart.jsx';
import Orders from './pages/Orders.jsx';
import Admin from './pages/Admin.jsx';

// HashRouter: works on GitHub Pages static hosting without server rewrites.
function Header() {
  const { user, logout, cartCount } = useStore();
  return (
    <header className="header">
      <Link to="/" className="logo">☕ Mahendra Store</Link>
      <nav>
        <NavLink to="/">Products</NavLink>
        <NavLink to="/orders">Orders</NavLink>
        <NavLink to="/admin">Admin</NavLink>
        <NavLink to="/cart">Cart{cartCount > 0 ? ` (${cartCount})` : ''}</NavLink>
        {user ? (
          <>
            <span className="muted">Hi, {user.name}</span>
            <button className="ghost" onClick={logout}>Logout</button>
          </>
        ) : (
          <>
            <NavLink to="/login">Login</NavLink>
            <NavLink to="/register" className="cta">Register</NavLink>
          </>
        )}
      </nav>
    </header>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <HashRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="*" element={<main className="container"><h1>404</h1><Link to="/">Go home</Link></main>} />
        </Routes>
        <footer className="footer">
          Built by <strong>Mahendra Bhalsing</strong> — Java Backend Developer · React + Spring Boot ·
          Daily Java concepts: <a href="https://www.instagram.com/java.with.mahendra/" target="_blank" rel="noreferrer">@java.with.mahendra</a>
        </footer>
      </HashRouter>
    </StoreProvider>
  );
}
