const express = require('express');
const asyncHandler = require('express-async-handler');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { protect, admin } = require("../middleware/authMiddleware");

const router = express.Router();

// ============================================
// @route   POST /api/users/login
// @desc    Login user & get token
// @access  Public
// ============================================
router.post(
  '/login',
  asyncHandler(async (req, res) => {
    const { email, password } = req.body;

    const user = await User.findOne({ email: email.toLowerCase() }).select("+password");

    if (!user) {
      res.status(401);
      throw new Error('Invalid email or password');
    }

    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      res.status(401);
      throw new Error('Invalid email or password');
    }

    const token = user.generateToken();

    res.json({
      _id: user._id,
      fullName: user.fullName,
      email: user.email,
      isAdmin: user.isAdmin,
      addresses: user.addresses,
      token
    });
  })
);

// ============================================
// @route   GET /api/users/profile
// @desc    Get current user's profile
// @access  Private
// ============================================
router.get(
  '/profile',
  protect,
  asyncHandler(async (req, res) => {
    const user = await User.findById(req.user._id).select('-password');
    if (!user) {
      res.status(404);
      throw new Error('User not found');
    }
    res.json(user);
  })
);

// ============================================
// @route   PUT /api/users/profile
// @desc    Update user profile
// @access  Private
// ============================================
router.put(
  '/profile',
  protect,
  asyncHandler(async (req, res) => {
    const user = await User.findById(req.user._id);
    if (!user) {
      res.status(404);
      throw new Error('User not found');
    }

    const { fullName, email, password, addresses } = req.body;

    if (fullName) user.fullName = fullName;
    if (email) user.email = email.toLowerCase();
    if (addresses) user.addresses = addresses;

    if (password) {
      const salt = await bcrypt.genSalt(10);
      user.password = await bcrypt.hash(password, salt);
    }

    const updatedUser = await user.save();

    res.json({
      _id: updatedUser._id,
      fullName: updatedUser.fullName,
      email: updatedUser.email,
      isAdmin: updatedUser.isAdmin,
      addresses: updatedUser.addresses
    });
  })
);

// ============================================
// @route   GET /api/users
// @desc    Admin: Get all users
// @access  Private/Admin
// ============================================
router.get(
  '/',
  protect,
  admin,
  asyncHandler(async (req, res) => {
    const users = await User.find({}).select('-password');
    res.json(users);
  })
);

// ============================================
// @route   DELETE /api/users/:id
// @desc    Admin: Delete a user
// @access  Private/Admin
// ============================================
router.delete(
  '/:id',
  protect,
  admin,
  asyncHandler(async (req, res) => {
    const user = await User.findById(req.params.id);
    if (!user) {
      res.status(404);
      throw new Error('User not found');
    }

    await user.deleteOne();
    res.json({ message: 'User removed successfully' });
  })
);

module.exports = router;
