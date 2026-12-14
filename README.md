# NovaMart — Full-Stack MERN E-Commerce Product Catalog

A modular, production-ready full-stack **MERN (MongoDB, Express.js, React.js, Node.js)** E-Commerce Product Catalog application featuring RESTful CRUD APIs, MongoDB Atlas persistence, React Router navigation, route-level code splitting, search/filtering/sorting, and cloud deployment support (Vercel + Render + MongoDB Atlas).

---

## Folder Architecture

```text
ecommerce-capstone/
├── frontend/
│   ├── public/
│   │   ├── favicon.svg
│   │   └── images/
│   ├── src/
│   │   ├── assets/hero-banner.svg
│   │   ├── components/
│   │   ├── context/ProductContext.jsx
│   │   ├── hooks/useDebounce.js
│   │   ├── layouts/MainLayout.jsx
│   │   ├── pages/
│   │   ├── services/api.js
│   │   ├── utils/formatters.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── vercel.json
│   └── .env.example
├── backend/
│   ├── config/db.js
│   ├── controllers/
│   ├── middleware/
│   ├── models/Product.js
│   ├── routes/
│   ├── utils/
│   ├── server.js
│   ├── package.json
│   └── .env.example
├── .gitignore
└── README.md
```

---

## REST API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/health` | API health check |
| `GET` | `/api/products` | List products (`?search=&category=&minPrice=&maxPrice=&sort=`) |
| `GET` | `/api/products/:id` | Retrieve single product by MongoDB `_id` |
| `POST` | `/api/products` | Create a new product |
| `PUT` | `/api/products/:id` | Update an existing product |
| `DELETE` | `/api/products/:id` | Delete a product |
| `GET` | `/api/categories` | Aggregate category counts & price ranges |

---

## Environment Variables

### Backend (`backend/.env`)
Copy `backend/.env.example` to `backend/.env`:
```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb+srv://<username>:<password>@<cluster-url>/ecommerce_capstone?retryWrites=true&w=majority
CORS_ORIGIN=http://localhost:5173
```

### Frontend (`frontend/.env`)
Copy `frontend/.env.example` to `frontend/.env`:
```env
VITE_API_BASE_URL=http://localhost:5000/api
```
*(In production on Vercel, set `VITE_API_BASE_URL` to your deployed Render backend URL ending with `/api`.)*

---

## Local Setup & Execution

### 1. Backend
```bash
cd backend
npm install
# Configure backend/.env with your MongoDB URI
npm run seed   # Optional: populate 10 sample products
npm run dev
```

### 2. Frontend
```bash
cd frontend
npm install
npm run dev
```
Visit `http://localhost:5173`.

---

## Cloud Deployment Guide

1. **MongoDB Atlas**: Create a free M0 cluster, create a database user, allow network access (`0.0.0.0/0` for Render), and copy the SRV connection string.
2. **GitHub**: Push the `ecommerce-capstone` repository (ensure `.env` files remain excluded by `.gitignore`).
3. **Render (Backend)**:
   - Create a **Web Service** pointing to `backend` as the Root Directory.
   - Build Command: `npm install` | Start Command: `npm run start`.
   - Set Environment Variables: `NODE_ENV=production`, `MONGO_URI=<your-atlas-uri>`, `CORS_ORIGIN=https://<your-vercel-app>.vercel.app`.
4. **Vercel (Frontend)**:
   - Import the repo with Root Directory set to `frontend`.
   - Set Environment Variable: `VITE_API_BASE_URL=https://<your-render-service>.onrender.com/api`.
   - Deploy (`vercel.json` handles React Router SPA rewrites).
