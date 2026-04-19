// =============================================
// routes/products.js — Product Catalog
// GET /api/products          → all products
// GET /api/products/:id      → single product
// =============================================

const express         = require("express");
const { products }    = require("../db");
const { verifyToken } = require("../middleware/auth");

const router = express.Router();

// Get ALL products (Protected - must be logged in)
router.get("/", verifyToken, (req, res) => {
  res.json({
    message:  "Products fetched successfully",
    count:    products.length,
    products: products
  });
});

// Get ONE product by ID (Protected)
router.get("/:id", verifyToken, (req, res) => {
  const id      = parseInt(req.params.id);
  const product = products.find(p => p.id === id);

  if (!product) {
    return res.status(404).json({ message: "Product not found." });
  }

  res.json({ product });
});

module.exports = router;
