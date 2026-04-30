const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();

// Debug (see all requests)
app.use((req, res, next) => {
  console.log("REQUEST:", req.method, req.url);
  next();
});

// Middleware
app.use(express.json());
app.use(cors());
app.use(express.static(__dirname));

// Storage
let products = [];

// LOGIN (temporary always works)
app.post('/api/login', (req, res) => {
  const pwd = req.body.password;

  if (pwd && pwd.trim() === "tiltcraft123") {
    res.json({ success: true });
  } else {
    res.status(401).json({ error: "Wrong password" });
  }
});

// GET PRODUCTS
app.get('/api/products', (req, res) => {
  res.json(products);
});

// ADD PRODUCT
app.post('/api/products', (req, res) => {
  products.push(req.body);
  res.json({ status: 'ok' });
});

// START SERVER
app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});