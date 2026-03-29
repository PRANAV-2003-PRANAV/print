const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  fileName: { type: String, required: true },
  pages: { type: Number, required: true },
  type: { type: String, enum: ['bw', 'color'], required: true },
  copies: { type: Number, required: true },
  price: { type: Number, required: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Order', orderSchema);
