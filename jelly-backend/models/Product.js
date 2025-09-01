const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String },
    category: { type: String, required: true }, // burger, pizza, pasta, chicken
    price: { type: Number, required: true },
    originalPrice: Number,
    discount: Number,
    image: { type: String, required: true },
    rating: { type: Number, default: 0 },
    numReviews: { type: Number, default: 0 },
    countInStock: { type: Number, default: 0 },
    customizationOptions: {
      sizes: [{ name: String, price: Number }],
      sauces: [{ name: String, price: Number }],
      extras: [{ name: String, price: Number }]
    },
    isFeatured: { type: Boolean, default: false }
  },
  { timestamps: true }
);

const Product = mongoose.model('Product', productSchema);

module.exports = Product;