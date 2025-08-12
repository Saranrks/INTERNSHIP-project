// models/Product.js
const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: String,
  price: Number,
  image: String,
  status: { type: String, enum: ['pending', 'approved'], default: 'pending' },
  // other fields
});

module.exports = mongoose.model('Product', productSchema);
