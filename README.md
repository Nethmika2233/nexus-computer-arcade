# Nexus Computer Arcade

A full-stack e-commerce site for a computer hardware retailer — custom gaming PC builds, refurbished machines, laptops, parts, repair services, and SMB support contracts.

## Tech Stack

- **Frontend:** React + Vite, Tailwind CSS, React Router
- **Backend:** Node.js + Express, SQLite (via Node's built-in `node:sqlite`)
- **Auth:** JWT sessions with bcrypt password hashing

## Features

- Product catalog with category filtering and search
- Custom PC build configurator with live pricing
- Shopping cart, checkout, and order tracking
- Customer accounts (register/login)
- Repair booking and SMB support contract signup
- Trade-in value estimator
- Seller dashboard — manage products/inventory, view orders, monthly profit & loss
- Admin dashboard — system overview, register new sellers

## Getting Started

Install dependencies for both the frontend and the backend:

```bash
npm install
cd server && npm install && cd ..
```

Copy the environment file templates and fill in values as needed:

```bash
cp .env.example .env
cp server/.env.example server/.env
```

Run both the frontend and backend together:

```bash
npm run dev:all
```

- Frontend: http://localhost:5173
- Backend API: http://localhost:4001

### Demo accounts

| Role   | Email             | Password   |
|--------|-------------------|------------|
| Seller | seller@nexus.lk   | seller123  |
| Admin  | admin@nexus.lk    | admin123   |

Customer accounts can be created via the Register page.
