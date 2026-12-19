import axios from 'axios';

// Backend base URL — set VITE_API_BASE_URL in .env (see .env.example).
const baseURL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';

export const api = axios.create({ baseURL, timeout: 4000 });

// Attach JWT (saved at login/register) to every request.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// ---- Demo mode -----------------------------------------------------------
// When the backend is unreachable (e.g. this UI is hosted on GitHub Pages
// but the Spring Boot API isn't deployed yet), the app falls back to the
// sample catalogue below so the demo still looks and works alive.
export const demoProducts = [
  { id: 1, name: 'Mechanical Keyboard', description: 'Hot-swappable switches, aluminium frame, RGB.', price: 3499, stock: 25, categoryName: 'Accessories', emoji: '⌨️' },
  { id: 2, name: 'USB-C Hub 7-in-1', description: 'HDMI 4K, 2× USB-A, SD/microSD, 100W PD.', price: 1999, stock: 40, categoryName: 'Accessories', emoji: '🔌' },
  { id: 3, name: 'Wireless Mouse', description: 'Silent clicks, 4000 DPI, 18-month battery.', price: 1299, stock: 60, categoryName: 'Accessories', emoji: '🖱️' },
  { id: 4, name: '27" QHD Monitor', description: 'IPS, 165Hz, height-adjustable stand.', price: 18999, stock: 12, categoryName: 'Displays', emoji: '🖥️' },
  { id: 5, name: 'Noise-Cancelling Headphones', description: 'ANC, 40h battery, Bluetooth 5.3.', price: 5999, stock: 30, categoryName: 'Audio', emoji: '🎧' },
  { id: 6, name: 'Laptop Stand', description: 'Aluminium, foldable, fits 11–17" laptops.', price: 1499, stock: 50, categoryName: 'Accessories', emoji: '💻' },
  { id: 7, name: 'Java in Action (Book)', description: 'Spring Boot deep-dive for backend developers.', price: 899, stock: 100, categoryName: 'Books', emoji: '☕' },
  { id: 8, name: 'Desk Lamp', description: 'Auto-dimming, USB-C powered, warm-to-cool.', price: 999, stock: 45, categoryName: 'Home Office', emoji: '💡' },
];

let demoMode = false;
export const isDemoMode = () => demoMode;

// Try the real API; on network failure switch to demo data.
export async function fetchProducts(search = '') {
  try {
    const { data } = await api.get('/api/products', { params: { search, page: 0, size: 24 } });
    demoMode = false;
    return data.content ?? data;
  } catch {
    demoMode = true;
    const q = search.toLowerCase();
    return demoProducts.filter((p) => p.name.toLowerCase().includes(q));
  }
}

export async function fetchProduct(id) {
  try {
    const { data } = await api.get(`/api/products/${id}`);
    demoMode = false;
    return data;
  } catch {
    demoMode = true;
    return demoProducts.find((p) => p.id === Number(id)) || null;
  }
}
