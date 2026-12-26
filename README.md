# Store - MERN eCommerce

A full-stack eCommerce application built with MongoDB, Express, React, and Node.js. Features a modern UI inspired by Amazon/Shopify with JWT authentication, product management, cart, wishlist, orders, and admin dashboard.

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React 19, Vite, Tailwind CSS |
| State | useContext + useReducer |
| Backend | Node.js, Express.js |
| Database | MongoDB with Mongoose |
| Auth | JWT + bcrypt |

---

## Project Structure

```
store/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # Navbar, ProductCard, Footer, Loader, etc.
│   │   ├── context/       # AuthContext, ProductContext, reducer
│   │   ├── pages/         # Home, ProductDetails, Cart, Login, Register, etc.
│   │   ├── utils/         # api.js (fetch-based)
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
├── server/                 # Express backend
│   ├── config/
│   │   └── db.js          # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── productController.js
│   │   ├── orderController.js
│   │   └── userController.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Product.js
│   │   └── Order.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── productRoutes.js
│   │   ├── orderRoutes.js
│   │   └── userRoutes.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── errorMiddleware.js
│   ├── utils/
│   │   └── generateToken.js
│   ├── data/
│   │   └── seed.js        # Seed products
│   ├── server.js
│   └── package.json
│
└── README.md
```

---

## Database Schema

### User
- `name`, `email`, `password` (bcrypt hashed)
- `role`: `'user' | 'admin'`
- `wishlist`: array of Product IDs

### Product
- `name`, `description`, `price`, `category`
- `image`, `stock`
- `rating`, `numReviews`, `reviews`

### Order
- `user`, `orderItems` (product, name, quantity, image, price)
- `shippingAddress` (address, city, postalCode, country)
- `paymentMethod`, `itemsPrice`, `taxPrice`, `shippingPrice`, `totalPrice`
- `isPaid`, `isDelivered`, `status`

---

## API Routes

### Auth (`/api/auth`)
| Method | Route | Description |
|--------|-------|-------------|
| POST | `/register` | Register user |
| POST | `/login` | Login user |
| POST | `/logout` | Logout |
| GET | `/profile` | Get profile (protected) |
| PUT | `/profile` | Update profile (protected) |

### Products (`/api/products`)
| Method | Route | Description |
|--------|-------|-------------|
| GET | `/` | Get all (supports search, category, price, sort, pagination) |
| GET | `/:id` | Get single product |
| POST | `/` | Create product (admin) |
| PUT | `/:id` | Update product (admin) |
| DELETE | `/:id` | Delete product (admin) |

### Orders (`/api/orders`)
| Method | Route | Description |
|--------|-------|-------------|
| POST | `/` | Create order (protected) |
| GET | `/myorders` | Get user orders (protected) |
| GET | `/:id` | Get order by ID (protected) |
| GET | `/` | Get all orders (admin) |
| PUT | `/:id/status` | Update order status (admin) |

### Users (`/api/users`)
| Method | Route | Description |
|--------|-------|-------------|
| GET | `/wishlist` | Get wishlist (protected) |
| POST | `/wishlist` | Add to wishlist (protected) |
| DELETE | `/wishlist/:productId` | Remove from wishlist (protected) |

---

## How to Run Locally

### Prerequisites
- Node.js 18+
- MongoDB (local or Atlas)

### 1. Clone and Install

```bash
cd store

# Install backend dependencies
cd server
npm install

# Install frontend dependencies
cd ../client
npm install
```

### 2. Environment Variables

Create `server/.env`:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/store
JWT_SECRET=your-super-secret-key-change-in-production
NODE_ENV=development
```

### 3. Seed Database (optional)

```bash
cd server
npm run seed
```

This creates sample products and an admin user:
- **Admin:** `admin@store.com` / `admin123`

### 4. Start Server

```bash
cd server
npm run dev
```

Server runs at `http://localhost:5000`

### 5. Start Client

```bash
cd client
npm run dev
```

Client runs at `http://localhost:5173` with API proxy to backend.

---

## Features

- **Authentication:** Register, Login, Logout, JWT, bcrypt
- **Products:** List, search, filter (category, price), sort, pagination
- **Cart:** Add, remove, update quantity, persist in localStorage
- **Orders:** Create order, order history, admin order management
- **Wishlist:** Add/remove (requires login)
- **Admin:** Add/edit/delete products, update order status
- **UI:** Sticky navbar, hero section, product cards with hover effects, responsive design
- **Toasts:** react-hot-toast for notifications
- **Protected routes:** Login/Register redirect, admin-only pages

---

## License

MIT
