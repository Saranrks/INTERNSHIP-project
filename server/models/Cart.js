// server/routes/cart.js

const express = require('express');
const router = express.Router();

// Dummy in-memory cart store (replace with DB in real app)
const userCarts = {};

// Get cart for a user
router.get('/:userId', (req, res) => {
  const { userId } = req.params;
  const cart = userCarts[userId] || [];
  res.json(cart);
});

// Add item to cart
router.post('/:userId', (req, res) => {
  const { userId } = req.params;
  const { productId, quantity } = req.body;

  if (!productId || !quantity) {
    return res.status(400).json({ error: 'Product ID and quantity are required' });
  }

  if (!userCarts[userId]) {
    userCarts[userId] = [];
  }

  const existingItemIndex = userCarts[userId].findIndex(item => item.productId === productId);
  if (existingItemIndex !== -1) {
    userCarts[userId][existingItemIndex].quantity += quantity;
  } else {
    userCarts[userId].push({ productId, quantity });
  }

  res.status(201).json({ message: 'Item added to cart' });
});

// Remove item from cart
router.delete('/:userId/:productId', (req, res) => {
  const { userId, productId } = req.params;
  if (!userCarts[userId]) {
    return res.status(404).json({ error: 'Cart not found' });
  }

  userCarts[userId] = userCarts[userId].filter(item => item.productId !== productId);
  res.json({ message: 'Item removed from cart' });
});

module.exports = router;
