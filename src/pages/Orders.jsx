import { useEffect, useState } from 'react';
import { api } from '../api.js';
import { useStore, formatINR } from '../context.jsx';

export default function Orders() {
  const { orders: localOrders, user } = useStore();
  const [orders, setOrders] = useState(localOrders);

  useEffect(() => {
    if (user && localStorage.getItem('token') !== 'demo') {
      api.get('/api/orders/my').then(({ data }) => setOrders(data)).catch(() => setOrders(localOrders));
    }
  }, []); // eslint-disable-line

  return (
    <main className="container">
      <h1>My orders</h1>
      {orders.length === 0 && <p className="muted">No orders yet. Place one from your cart.</p>}
      {orders.map((o) => (
        <article className="order" key={o.id}>
          <div className="card-row">
            <strong>Order #{String(o.id).slice(-6)}</strong>
            <span className="status">{o.status}</span>
          </div>
          <p className="muted">{o.createdAt ? new Date(o.createdAt).toLocaleString('en-IN') : ''}</p>
          <ul>
            {(o.items || []).map((i, idx) => (
              <li key={idx}>{i.productName} × {i.quantity} — {formatINR((i.unitPrice ?? i.priceAtPurchase) * i.quantity)}</li>
            ))}
          </ul>
          <p>Total <strong>{formatINR(o.totalAmount)}</strong></p>
        </article>
      ))}
    </main>
  );
}
