// =============================================
// db.js — Fake In-Memory Database
// (No real DB needed — good for learning!)
// In production: replace with MySQL / SAP HANA
// =============================================

// Stores all registered users
const users = [];

// Stores all placed orders
const orders = [];

// Product catalog
const products = [
  { id: 1, name: "Apple iPhone 15",       category: "Electronics", price: 79999, emoji: "📱", stock: true  },
  { id: 2, name: "Samsung 4K Smart TV",   category: "Electronics", price: 54999, emoji: "📺", stock: true  },
  { id: 3, name: "Sony WH-1000XM5",       category: "Electronics", price: 28990, emoji: "🎧", stock: true  },
  { id: 4, name: "Nike Air Max 270",       category: "Footwear",    price: 12995, emoji: "👟", stock: true  },
  { id: 5, name: "Adidas Running Shoes",  category: "Footwear",    price:  8999, emoji: "👟", stock: false },
  { id: 6, name: "Levi's Slim Fit Jeans", category: "Clothing",    price:  3499, emoji: "👖", stock: true  },
  { id: 7, name: "Allen Solly Shirt",     category: "Clothing",    price:  1899, emoji: "👔", stock: true  },
  { id: 8, name: "Prestige Rice Cooker",  category: "Kitchen",     price:  2499, emoji: "🍚", stock: true  },
  { id: 9, name: "Philips Air Fryer",     category: "Kitchen",     price:  6999, emoji: "🍳", stock: true  },
  { id:10, name: "JavaScript Book",       category: "Books",       price:   699, emoji: "📗", stock: true  },
];

module.exports = { users, orders, products };
