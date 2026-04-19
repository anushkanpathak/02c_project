// =============================================
// routes/auth.js — Register & Login
// POST /api/auth/register
// POST /api/auth/login
// =============================================

const express  = require("express");
const bcrypt   = require("bcryptjs");
const jwt      = require("jsonwebtoken");
const { users }  = require("../db");
const { SECRET } = require("../middleware/auth");

const router = express.Router();

// ---------- REGISTER ----------
// User sends: { name, email, password }
router.post("/register", async (req, res) => {
  const { name, email, password } = req.body;

  // Basic validation
  if (!name || !email || !password) {
    return res.status(400).json({ message: "Name, email, and password are required." });
  }

  // Check if email already used
  const existing = users.find(u => u.email === email);
  if (existing) {
    return res.status(400).json({ message: "Email already registered. Please login." });
  }

  // Hash the password (never store plain text!)
  const hashedPassword = await bcrypt.hash(password, 10);

  // Save user in our fake DB
  const newUser = {
    id:       users.length + 1,
    name:     name,
    email:    email,
    password: hashedPassword,
  };
  users.push(newUser);

  res.status(201).json({ message: "Registration successful! Please login." });
});

// ---------- LOGIN ----------
// User sends: { email, password }
// Returns: JWT token
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required." });
  }

  // Find user by email
  const user = users.find(u => u.email === email);
  if (!user) {
    return res.status(401).json({ message: "User not found. Please register first." });
  }

  // Compare password with hashed one
  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    return res.status(401).json({ message: "Wrong password. Try again." });
  }

  // Create JWT token (valid for 1 day)
  const token = jwt.sign(
    { id: user.id, name: user.name, email: user.email },
    SECRET,
    { expiresIn: "1d" }
  );

  res.json({
    message: "Login successful!",
    token:   token,
    user:    { id: user.id, name: user.name, email: user.email }
  });
});

module.exports = router;
