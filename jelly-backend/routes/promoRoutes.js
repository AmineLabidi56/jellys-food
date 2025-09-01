// routes/promoRoutes.js
const express = require('express');
const router = express.Router();
const { protect, admin } = require('../middleware/authMiddleware');
const {
  getPromos,
  getPromoByPage,
  createPromo,
  updatePromo,
  deletePromo
} = require('../controllers/promoController');

router.get('/', getPromos);
router.get('/page/:page', getPromoByPage);
router.post('/', protect, admin, createPromo);
router.put('/:id', protect, admin, updatePromo);
router.delete('/:id', protect, admin, deletePromo);

module.exports = router;