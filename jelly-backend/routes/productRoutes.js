const express = require('express');
const router = express.Router();
const {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  getProductsByCategory, // ✅ This is new
} = require('../controllers/productController');

// ✅ New route: must go before `/:id` to avoid conflict
router.get('/category/:category', getProductsByCategory);

// Other routes
router.get('/', getAllProducts);
router.get('/:id', getProductById);
router.post('/', createProduct);
router.put('/:id', updateProduct);
router.delete('/:id', deleteProduct);

module.exports = router;
