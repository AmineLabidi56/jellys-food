const express = require("express");
const router = express.Router();
const { protect, admin } = require("../middleware/authMiddleware");
const {
  createOrder,
  getUserOrders,
  getAllOrders,
  updateOrderStatus,
  markOrderAsPaid,
  deleteOrder,
} = require("../controllers/orderController");

// Apply admin middleware to all admin-only routes
router.get("/", protect, admin, getAllOrders);
router.put("/paid/:id", protect, admin, markOrderAsPaid);
router.put("/status/:id", protect, admin, updateOrderStatus);
router.delete("/:id", protect, admin, deleteOrder);

// User routes
router.post("/", protect, createOrder);
router.get("/myorders", protect, getUserOrders);

module.exports = router;