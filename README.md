# 🛍️ Mahendra Store — React Frontend

![React](https://img.shields.io/badge/React-18-blue) ![Vite](https://img.shields.io/badge/Vite-6-purple) ![GitHub Pages](https://img.shields.io/badge/Hosting-GitHub%20Pages-black)

React storefront for the [Spring Boot e-commerce backend](../ecommerce-backend) — product browsing & search, product details, JWT login/register, cart, checkout/orders, and an admin add-product page.

**Live demo:** https://MahendraBhalsing.github.io/ecommerce-frontend/ *(after first deploy — see below)*

> **Demo mode:** if the backend API isn't reachable, the UI automatically falls back to built-in sample products (labelled “Demo data — backend offline”) and cart/checkout work locally. So the hosted demo is always alive, even before the backend is deployed.

## ✨ Features
- Product grid with search, product detail page, quantity picker
- Register/login against the Spring Boot JWT API (token in `localStorage`, sent as `Authorization: Bearer …`)
- Cart with quantity controls and totals; place order; order history with status
- Admin page to create products (`POST /api/admin/products`, ADMIN role)
- Hash routing + relative base path → works on GitHub Pages with zero server config
- Clean hand-written CSS, responsive, no UI framework

## 🧱 Tech Stack
React 18 · Vite 6 · React Router 6 · Axios · plain CSS

## 🚀 Run locally
```bash
npm install
cp .env.example .env   # VITE_API_BASE_URL=http://localhost:8080
npm run dev            # http://localhost:5173
```
Start the backend first (`docker compose up` in `ecommerce-backend`), or just run the UI alone to see demo mode.

## 🔌 Configuration
| Variable | Default | Purpose |
|---|---|---|
| `VITE_API_BASE_URL` | `http://localhost:8080` | Spring Boot API base URL (no trailing slash) |

## 🌐 Deploy — GitHub Pages (free, recommended)
1. Push this folder to a GitHub repo named **`ecommerce-frontend`** (branch `main`).
2. Repo → **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Every push to `main` now builds and deploys via `.github/workflows/deploy.yml`.
4. Live at `https://<your-username>.github.io/ecommerce-frontend/`.

Once the backend is deployed (Render/Railway free tier), set repo variable `VITE_API_BASE_URL` (Settings → Secrets and variables → Actions → Variables) to its URL and re-run the workflow — the UI switches from demo data to the live API automatically. Remember to allow the Pages origin in the backend's CORS config.

### Alternatives
- **Vercel / Netlify:** import the repo, framework preset “Vite”, build `npm run build`, output `dist`, add `VITE_API_BASE_URL` env var. Both have free tiers and nicer preview URLs.
- Manual: `npm run build` and publish the `dist/` folder anywhere static.

## 👨‍💻 Author
**Built by Mahendra Bhalsing — Java Backend Developer**
Daily Java & Spring Boot concepts on Instagram: [@java.with.mahendra](https://www.instagram.com/java.with.mahendra/)
