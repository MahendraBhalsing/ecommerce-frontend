import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../api.js';
import { useStore } from '../context.jsx';

export function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const { login } = useStore();
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault(); setError('');
    try {
      const { data } = await api.post('/api/auth/login', form);
      login(data); navigate('/');
    } catch (err) {
      // Demo fallback so the hosted UI is explorable without a backend.
      if (!err.response) { login({ token: 'demo', name: form.email.split('@')[0] || 'Guest', email: form.email, roles: ['USER'] }); navigate('/'); }
      else setError(err.response.data?.message || 'Login failed. Check your credentials.');
    }
  };

  return (
    <main className="container narrow">
      <h1>Login</h1>
      <form className="form" onSubmit={submit}>
        <label>Email<input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></label>
        <label>Password<input type="password" required value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /></label>
        {error && <p className="error">{error}</p>}
        <button type="submit">Login</button>
        <p className="muted">New here? <Link to="/register">Create an account</Link></p>
      </form>
    </main>
  );
}

export function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const { login } = useStore();
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault(); setError('');
    try {
      const { data } = await api.post('/api/auth/register', form);
      login(data); navigate('/');
    } catch (err) {
      if (!err.response) { login({ token: 'demo', name: form.name, email: form.email, roles: ['USER'] }); navigate('/'); }
      else setError(err.response.data?.message || 'Registration failed.');
    }
  };

  return (
    <main className="container narrow">
      <h1>Create account</h1>
      <form className="form" onSubmit={submit}>
        <label>Name<input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label>
        <label>Email<input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></label>
        <label>Password<input type="password" required minLength="6" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /></label>
        {error && <p className="error">{error}</p>}
        <button type="submit">Register</button>
        <p className="muted">Already registered? <Link to="/login">Login</Link></p>
      </form>
    </main>
  );
}
