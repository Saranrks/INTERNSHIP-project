// backend/routes/cartRoutes.js
import express from 'express';
import Cart from '../models/Cart.js';

const router = express.Router();

// Save cart
router.post('/:userId', async (req, res) => {
  const { items } = req.body;
  const userId = req.params.userId;

  try {
    const newCart = new Cart({ userId, items });
    await newCart.save();
    res.status(201).json(newCart);
  } catch (err) {
    res.status(500).json({ error: 'Error saving cart' });
  }
});

// Get approved cart
router.get('/:userId', async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.params.userId, approved: true });
    res.json(cart);
  } catch (err) {
    res.status(500).json({ error: 'Error fetching cart' });
  }
});

export default router;
