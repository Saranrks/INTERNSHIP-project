// backend/routes/adminRoutes.js
import express from 'express';
import Cart from '../models/Cart.js';

const router = express.Router();

// Get all pending carts
router.get('/pending-carts', async (req, res) => {
  try {
    const carts = await Cart.find({ approved: false });
    res.json(carts);
  } catch (err) {
    res.status(500).json({ error: 'Error fetching pending carts' });
  }
});

// Approve cart
router.put('/approve-cart/:id', async (req, res) => {
  try {
    const updated = await Cart.findByIdAndUpdate(
      req.params.id,
      { approved: true },
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: 'Error approving cart' });
  }
});

export default router;
