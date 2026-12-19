import { useEffect, useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { fetchProduct } from '../api.js';
import { useStore, formatINR } from '../context.jsx';

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const { addToCart } = useStore();
  const navigate = useNavigate();

  useEffect(() => { fetchProduct(id).then(setProduct); }, [id]);
  if (!product) return <main className="container"><p className="muted">Loading…</p></main>;

  return (
    <main className="container">
      <Link to="/" className="muted">← Back to products</Link>
      <section className="detail">
        <div className="detail-media">{product.imageUrl ? <img src={product.imageUrl} alt={product.name} /> : <span className="emoji big">{product.emoji || '🛍️'}</span>}</div>
        <div>
          <p className="card-cat">{product.categoryName}</p>
          <h1>{product.name}</h1>
          <p className="muted">{product.description}</p>
          <p className="price">{formatINR(product.price)}</p>
          <p className="muted">{product.stock > 0 ? `In stock (${product.stock})` : 'Out of stock'}</p>
          <div className="card-row">
            <label>Qty <input type="number" min="1" max={product.stock} value={qty} onChange={(e) => setQty(Number(e.target.value))} style={{ width: 70 }} /></label>
          </div>
          <div className="actions">
            <button disabled={product.stock <= 0} onClick={() => addToCart(product, qty)}>Add to cart</button>
            <button className="secondary" disabled={product.stock <= 0} onClick={async () => { await addToCart(product, qty); navigate('/cart'); }}>Buy now</button>
          </div>
        </div>
      </section>
    </main>
  );
}
