import { useState } from 'react';
import { api } from '../api.js';
import { useStore } from '../context.jsx';

export default function Admin() {
  const { user } = useStore();
  const [form, setForm] = useState({ name: '', description: '', price: '', stock: '', imageUrl: '', categoryId: 1 });
  const [msg, setMsg] = useState('');
  const isAdmin = user?.roles?.includes('ADMIN');

  const submit = async (e) => {
    e.preventDefault(); setMsg('');
    try {
      await api.post('/api/admin/products', { ...form, price: Number(form.price), stock: Number(form.stock), categoryId: Number(form.categoryId) });
      setMsg('✅ Product created.'); setForm({ name: '', description: '', price: '', stock: '', imageUrl: '', categoryId: 1 });
    } catch (err) {
      setMsg(err.response ? (err.response.data?.message || 'Failed — admin role required.') : '⚠️ Backend offline — connect the Spring Boot API to add products.');
    }
  };

  return (
    <main className="container narrow">
      <h1>Admin — add product</h1>
      {!isAdmin && <p className="muted">Note: creating products needs an ADMIN account on the backend (seeded admin in the backend README).</p>}
      <form className="form" onSubmit={submit}>
        <label>Name<input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label>
        <label>Description<textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></label>
        <label>Price (₹)<input type="number" min="0" step="0.01" required value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} /></label>
        <label>Stock<input type="number" min="0" required value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} /></label>
        <label>Image URL<input value={form.imageUrl} onChange={(e) => setForm({ ...form, imageUrl: e.target.value })} placeholder="https://…" /></label>
        <label>Category ID<input type="number" min="1" required value={form.categoryId} onChange={(e) => setForm({ ...form, categoryId: e.target.value })} /></label>
        {msg && <p>{msg}</p>}
        <button type="submit">Create product</button>
      </form>
    </main>
  );
}
