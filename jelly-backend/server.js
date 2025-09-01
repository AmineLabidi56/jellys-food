// server.js
const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');

const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');
const userRoutes = require('./routes/userRoutes');
const orderRoutes = require('./routes/orderRoutes');
const promoRoutes = require('./routes/promoRoutes'); // <== added promoRoutes
const { protect } = require('./middleware/authMiddleware');

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

// === Connect to MongoDB ===
connectDB();

// === Global Middleware ===
app.use(cors());
app.use(express.json());

// === API Routes ===
app.use('/api/auth', authRoutes);         // Register/Login
app.use('/api/products', productRoutes);  // Product management
app.use('/api/users', userRoutes);        // User profiles
app.use('/api/orders', orderRoutes);      // Order processing
app.use('/api/promos', promoRoutes);      // Promo management (NEW)

// === Example protected test route ===
app.get('/api/protected', protect, (req, res) => {
  res.json({ message: '✅ You accessed a protected route', user: req.user });
});

// === Health check ===
app.get('/', (req, res) => {
  res.send("🌐 Jelly's Food API is running");
});

// === Error handling middleware ===
app.use((err, req, res, next) => {
  console.error('❌ Error:', err.stack);
  const status = res.statusCode || 500;
  res.status(status).json({
    message: err.message || 'Something went wrong',
    stack: process.env.NODE_ENV === 'production' ? undefined : err.stack,
  });
});

// === Start Server ===
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
