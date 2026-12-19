import { Link, useNavigate } from 'react-router-dom';
import { useStore, formatINR } from '../context.jsx';

export default function Cart() {
  const { cart, cartTotal, updateQty, removeFromCart, placeOrder, user } = useStore();
  const navigate = useNavigate();

  if (cart.length === 0) return (
    <main className="container narrow"><h1>Your cart</h1><p className="muted">Cart is empty.</p><Link to="/">Browse products →</Link></main>
  );

  const checkout = async () => { await placeOrder(); navigate('/orders'); };

  return (
    <main className="container">
      <h1>Your cart</h1>
      <table className="table">
        <thead><tr><th>Product</th><th>Price</th><th>Qty</th><th>Subtotal</th><th></th></tr></thead>
        <tbody>
          {cart.map((i) => (
            <tr key={i.productId}>
              <td>{i.emoji} {i.productName}</td>
              <td>{formatINR(i.unitPrice)}</td>
              <td>
                <button className="ghost" onClick={() => updateQty(i.productId, i.quantity - 1)}>−</button>
                <span className="qty">{i.quantity}</span>
                <button className="ghost" onClick={() => updateQty(i.productId, i.quantity + 1)}>+</button>
              </td>
              <td>{formatINR(i.unitPrice * i.quantity)}</td>
              <td><button className="ghost danger" onClick={() => removeFromCart(i.productId)}>Remove</button></td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="summary">
        <p>Subtotal <strong>{formatINR(cartTotal)}</strong></p>
        <p className="muted">Shipping &amp; taxes calculated at payment (Razorpay — coming soon).</p>
        {!user && <p className="muted">Tip: <Link to="/login">login</Link> so your order is saved to your account when the backend is live.</p>}
        <button onClick={checkout}>Place order</button>
      </div>
    </main>
  );
}
