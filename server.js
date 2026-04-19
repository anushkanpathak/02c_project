// =============================================
// O2C App - Main Server
// Simple Node.js + Express backend
// =============================================

const express = require("express");
const cors    = require("cors");
const path    = require("path");

const authRoutes    = require("./routes/auth");
const productRoutes = require("./routes/products");
const orderRoutes   = require("./routes/orders");

const app  = express();
const PORT = 3000;

// ---- Middleware ----
app.use(cors());                         // Allow frontend to call backend
app.use(express.json());                 // Read JSON from request body
app.use(express.static(path.join(__dirname, "../frontend/public"))); // Serve HTML files

// ---- Routes ----
app.use("/api/auth",     authRoutes);    // /api/auth/register  /api/auth/login
app.use("/api/products", productRoutes); // /api/products
app.use("/api/orders",   orderRoutes);   // /api/orders

// ---- Start Server ----
app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
  console.log(`📦 O2C App is ready!`);
});
