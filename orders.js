// =============================================
// routes/orders.js — Place & View Orders
// POST /api/orders           → place new order
// GET  /api/orders           → my orders
// GET  /api/orders/:id       → single order
// =============================================

const express         = require("express");
const { v4: uuidv4 } = require("uuid");
const { orders, products } = require("../db");
const { verifyToken }      = require("../middleware/auth");

const router = express.Router();

// ---------- PLACE ORDER ----------
// Body: { items: [{productId, qty}], address, payment }
router.post("/", verifyToken, (req, res) => {
  const { items, address, payment } = req.body;

  // Validate input
  if (!items || items.length === 0) {
    return res.status(400).json({ message: "Cart is empty. Add products first." });
  }
  if (!address || !payment) {
    return res.status(400).json({ message: "Address and payment method are required." });
  }

  // Build order items with full product info
  const orderItems = [];
  for (const item of items) {
    const product = products.find(p => p.id === item.productId);
    if (!product) {
      return res.status(400).json({ message: `Product ID ${item.productId} not found.` });
    }
    if (!product.stock) {
      return res.status(400).json({ message: `${product.name} is out of stock.` });
    }
    orderItems.push({
      productId: product.id,
      name:      product.name,
      emoji:     product.emoji,
      price:     product.price,
      qty:       item.qty,
      total:     product.price * item.qty
    });
  }

  // Calculate totals
  const subtotal = orderItems.reduce((sum, i) => sum + i.total, 0);
  const shipping = subtotal >= 999 ? 0 : 99;
  const tax      = Math.round(subtotal * 0.18);  // 18% GST
  const grandTotal = subtotal + shipping + tax;

  // Create order object
  const newOrder = {
    orderId:   "OD-" + uuidv4().slice(0, 8).toUpperCase(),
    userId:    req.user.id,           // from JWT token
    userName:  req.user.name,
    userEmail: req.user.email,
    items:     orderItems,
    address:   address,
    payment:   payment,
    subtotal:  subtotal,
    shipping:  shipping,
    tax:       tax,
    grandTotal:grandTotal,
    status:    "Confirmed",
    createdAt: new Date().toISOString()
  };

  orders.push(newOrder);  // Save to our fake DB

  res.status(201).json({
    message: "Order placed successfully!",
    order:   newOrder
  });
});

// ---------- GET MY ORDERS ----------
router.get("/", verifyToken, (req, res) => {
  // Only return orders belonging to logged-in user
  const myOrders = orders.filter(o => o.userId === req.user.id);

  res.json({
    message: "Orders fetched",
    count:   myOrders.length,
    orders:  myOrders
  });
});

// ---------- GET SINGLE ORDER ----------
router.get("/:orderId", verifyToken, (req, res) => {
  const order = orders.find(
    o => o.orderId === req.params.orderId && o.userId === req.user.id
  );

  if (!order) {
    return res.status(404).json({ message: "Order not found." });
  }

  res.json({ order });
});

module.exports = router;
