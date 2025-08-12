const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// Get all pending products for admin approval
router.get('/admin/pending-products', async (req, res) => {
  try {
    const pendingProducts = await Product.find({ status: 'pending' });
    res.json(pendingProducts);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Approve a product by ID
router.put('/admin/approve-product/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findByIdAndUpdate(id, { status: 'approved' }, { new: true });
    if (!product) return res.status(404).json({ error: 'Product not found' });
    res.json(product);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all approved products (for user view)
router.get('/products', async (req, res) => {
  try {
    const products = await Product.find({ status: 'approved' });
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
