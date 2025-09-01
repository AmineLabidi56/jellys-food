// models/Promo.js
const mongoose = require('mongoose');

const promoSchema = new mongoose.Schema({
  page: { 
    type: String, 
    required: true,
    enum: ['home', 'burgers', 'pizza', 'chicken', 'pasta'] 
  },
  bannerImage: { type: String, required: true },
  title: { type: String, required: true },
  subtitle: { type: String, required: true },
  priceText: { type: String, required: true },
  price: { type: Number, required: true },
  isActive: { type: Boolean, default: true },
  startDate: { type: Date, default: Date.now },
  endDate: Date
}, { timestamps: true });

module.exports = mongoose.model('Promo', promoSchema);