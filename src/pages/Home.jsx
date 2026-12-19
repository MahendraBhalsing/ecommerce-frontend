import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchProducts, isDemoMode } from '../api.js';
import { useStore, formatINR } from '../context.jsx';

export default function Home() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [demo, setDemo] = useState(false);
  const { addToCart } = useStore();

  const load = async (q = '') => {
    setLoading(true);
    setProducts(await fetchProducts(q));
    setDemo(isDemoMode());
    setLoading(false);
  };
  useEffect(() => { load(); }, []);

  return (
    <main className="container">
      <section className="hero">
        <h1>Mahendra Store</h1>
        <p>Full-stack e-commerce demo — React frontend + Spring Boot REST API with JWT auth.</p>
        <form className="search" onSubmit={(e) => { e.preventDefault(); load(search); }}>
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search products…" />
          <button type="submit">Search</button>
        </form>
        {demo && <p className="demo-badge">Demo data — backend offline. Cart &amp; checkout work locally.</p>}
      </section>

      {loading ? <p className="muted">Loading products…</p> : (
        <section className="grid">
          {products.map((p) => (
            <article className="card" key={p.id}>
              <Link to={`/product/${p.id}`} className="card-media">{p.imageUrl ? <img src={p.imageUrl} alt={p.name} /> : <span className="emoji">{p.emoji || '🛍️'}</span>}</Link>
              <p className="card-cat">{p.categoryName}</p>
              <h3><Link to={`/product/${p.id}`}>{p.name}</Link></h3>
              <p className="muted">{p.description}</p>
              <div className="card-row">
                <strong>{formatINR(p.price)}</strong>
                <span className="muted">{p.stock > 0 ? `In stock (${p.stock})` : 'Out of stock'}</span>
              </div>
              <button disabled={p.stock <= 0} onClick={() => addToCart(p)}>Add to cart</button>
            </article>
          ))}
          {products.length === 0 && <p className="muted">No products found.</p>}
        </section>
      )}
    </main>
  );
}
