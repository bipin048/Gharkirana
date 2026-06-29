# GharKirana

**Tapaiko Ghar Najikai Ko Kirana Pasal** — A modern local grocery ordering website for Nepali customers.

Browse groceries, add items to cart, place orders with Cash on Delivery or QR payment, and manage your store from a full admin dashboard.

---

## Features

### Customer Store
- Modern homepage with hero, search, categories, featured products, and monthly packages
- Product listing with search, category, price range, and availability filters
- Product detail pages with related items
- Shopping cart persisted in `localStorage`
- Checkout without login (name, phone, address, COD/QR)
- Order confirmation page with order ID
- Monthly ration packages page
- About and Contact pages
- Fully responsive mobile-friendly UI
- Nepali-English mixed copy throughout

### Admin Panel (`/admin/login`)
- JWT authentication with secure token storage
- Dashboard with stats: products, orders, pending, completed, revenue
- Product management: create, edit, delete, stock toggle, featured, packages
- Order management: view details, update order status and payment status
- Protected routes with sidebar navigation

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React 18, Vite, Tailwind CSS |
| Routing | React Router DOM |
| State | React Context API |
| HTTP | Axios |
| Icons | lucide-react |
| Notifications | react-hot-toast |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Auth | JWT + bcrypt |

---

## Folder Structure

```
GharKirana/
├── client/                    # React frontend
│   ├── src/
│   │   ├── components/        # Header, Footer, ProductCard, AdminLayout, etc.
│   │   ├── context/           # CartContext, AuthContext
│   │   ├── pages/             # Home, Products, Cart, Checkout, Admin pages
│   │   ├── services/          # api.js (Axios + JWT)
│   │   ├── data/              # constants.js
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example
│   └── package.json
├── server/                    # Express backend
│   ├── src/
│   │   ├── config/            # db.js
│   │   ├── controllers/       # auth, product, order, category
│   │   ├── middleware/        # auth, error handling
│   │   ├── models/            # User, Product, Order, Category
│   │   ├── routes/
│   │   ├── seed/              # seedData.js
│   │   └── server.js
│   ├── .env.example
│   └── package.json
└── README.md
```

---

## Prerequisites

- **Node.js** 18 or higher
- **MongoDB** (local installation or [MongoDB Atlas](https://www.mongodb.com/atlas))

---

## Installation

### 1. Install dependencies

```bash
# Backend
cd server
npm install

# Frontend
cd ../client
npm install
```

### 2. Environment variables

**Backend** — create `server/.env` from `server/.env.example`:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/gharkirana
JWT_SECRET=your_super_secret_jwt_key_change_this
CLIENT_URL=http://localhost:5173
```

For MongoDB Atlas, use your connection string:
```env
MONGO_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/gharkirana?retryWrites=true&w=majority
```

**Frontend** — create `client/.env` from `client/.env.example`:

```env
VITE_API_URL=http://localhost:5000/api
```

### 3. Seed the database

```bash
cd server
npm run seed
```

This clears existing data and inserts:
- 9 categories
- 30 grocery products
- 5 monthly packages
- Default admin user

**Default admin credentials:**
| Field | Value |
|-------|-------|
| Email | `admin@gharkirana.com` |
| Password | `admin123` |

---

## How to Run

Open **two terminals**:

**Terminal 1 — Backend:**
```bash
cd server
npm run dev
```
API runs at **http://localhost:5000**

**Terminal 2 — Frontend:**
```bash
cd client
npm run dev
```
Website runs at **http://localhost:5173**

### URLs

| Page | URL |
|------|-----|
| Store Home | http://localhost:5173 |
| Products | http://localhost:5173/products |
| Admin Login | http://localhost:5173/admin/login |
| Admin Dashboard | http://localhost:5173/admin/dashboard |

---

## Available Scripts

| Location | Command | Description |
|----------|---------|-------------|
| `server/` | `npm run dev` | Start API with nodemon |
| `server/` | `npm run seed` | Seed database |
| `server/` | `npm start` | Start API (production) |
| `client/` | `npm run dev` | Start Vite dev server |
| `client/` | `npm run build` | Production build |
| `client/` | `npm run preview` | Preview production build |

---

## API Endpoints

| Method | Endpoint | Access |
|--------|----------|--------|
| POST | `/api/auth/login` | Public |
| GET | `/api/auth/me` | Admin (JWT) |
| GET | `/api/products` | Public |
| GET | `/api/products/featured` | Public |
| GET | `/api/products/packages` | Public |
| GET | `/api/products/:id` | Public |
| GET | `/api/products/stats` | Admin |
| POST/PUT/DELETE | `/api/products` | Admin |
| GET | `/api/categories` | Public |
| POST | `/api/orders` | Public |
| GET | `/api/orders/:id` | Public |
| GET | `/api/orders` | Admin |
| GET | `/api/orders/stats` | Admin |
| PUT | `/api/orders/:id/status` | Admin |

---

## License

MIT
