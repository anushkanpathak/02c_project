# 🛒 O2C App — Order to Cash Portal

## 📁 Project Structure

```
o2c-app/
├── backend/
│   ├── server.js           ← Main server file (run this)
│   ├── db.js               ← Fake in-memory database
│   ├── package.json        ← Dependencies list
│   ├── middleware/
│   │   └── auth.js         ← JWT token checker
│   └── routes/
│       ├── auth.js         ← Register & Login APIs
│       ├── products.js     ← Products API
│       └── orders.js       ← Orders API
└── frontend/
    └── public/
        └── index.html      ← Complete frontend (auto-served by backend)
```

---

## 🚀 How to Run (Step by Step)

### Step 1 — Install Node.js
Download from: https://nodejs.org (LTS version)

### Step 2 — Install dependencies
Open terminal/cmd inside the `backend` folder:
```
cd backend
npm install
```

### Step 3 — Start the server
```
npm start
```
You will see:
```
✅ Server running at http://localhost:3000
```

### Step 4 — Open the app
Go to browser: **http://localhost:3000**

---

## 🔗 API Endpoints

| Method | URL                     | Auth? | Description        |
|--------|-------------------------|-------|--------------------|
| POST   | /api/auth/register      | ❌    | Create new account |
| POST   | /api/auth/login         | ❌    | Login, get token   |
| GET    | /api/products           | ✅    | Get all products   |
| GET    | /api/products/:id       | ✅    | Get one product    |
| POST   | /api/orders             | ✅    | Place new order    |
| GET    | /api/orders             | ✅    | My order history   |
| GET    | /api/orders/:orderId    | ✅    | Get single order   |

> ✅ = Needs Authorization header: `Bearer <token>`

---

## 🔄 O2C Flow

```
Register/Login → Products Page → Add to Cart → Checkout → Receipt
```

---

## 📝 Tech Stack

| Layer    | Technology              |
|----------|-------------------------|
| Backend  | Node.js + Express       |
| Auth     | JWT + bcryptjs          |
| Database | In-memory (fake DB)     |
| Frontend | Plain HTML + CSS + JS   |

> **Note:** Data resets when server restarts (no real DB).
> For production: connect MySQL or SAP HANA.

---

## 🧪 Test with Postman (optional)

**Register:**
```
POST http://localhost:3000/api/auth/register
Body: { "name": "Rahul", "email": "test@test.com", "password": "123456" }
```

**Login:**
```
POST http://localhost:3000/api/auth/login
Body: { "email": "test@test.com", "password": "123456" }
```
Copy the token from response!

**Get Products:**
```
GET http://localhost:3000/api/products
Header: Authorization: Bearer <paste_token_here>
```
