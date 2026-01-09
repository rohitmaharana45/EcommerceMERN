import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cors from 'cors';
import authRoutes from './routes/authRoutes.js';
import productRoutes from './routes/productRoutes.js';
import cartRoutes from './routes/cartRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import paymentRoutes from './routes/paymentRoutes.js';

dotenv.config();

const app = express();

// Middleware
app.use(cors());
// Stripe webhook needs raw body, handle it before JSON parser
app.use('/api/payment/webhook', express.raw({ type: 'application/json' }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/payment', paymentRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ message: 'Server is running' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something went wrong!', error: err.message });
});

// Connect to MongoDB
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/ecommerce';

if (!process.env.MONGO_URI) {
  console.warn("⚠️  MONGO_URI not set in .env file, using default: mongodb://localhost:27017/ecommerce");
  console.warn("⚠️  Please create a .env file with your MongoDB connection string");
}


// MongoDB connection options
const mongooseOptions = {
  serverSelectionTimeoutMS: 5000, // Timeout after 5s instead of 30s
  socketTimeoutMS: 45000,
};

mongoose
  .connect(MONGO_URI, mongooseOptions)
  .then(() => {
    console.log('✅ Connected to MongoDB');
    app.listen(PORT, () => {
      console.log(`✅ Server is running on port ${PORT}`);
      console.log(`✅ API available at http://localhost:${PORT}/api`);
    });
  })
  .catch((error) => {
    console.error('❌ MongoDB connection error:', error.message);
    console.error('\n💡 Solutions:');
    console.error('1. Start MongoDB: net start MongoDB (Windows)');
    console.error('2. Or use MongoDB Atlas (cloud): https://www.mongodb.com/cloud/atlas');
    console.error('3. Update MONGO_URI in .env file\n');
    
    // Optionally start server anyway (for testing without DB)
    console.log('⚠️  Starting server without database connection...');
    console.log('⚠️  Some features may not work until MongoDB is connected.\n');
    app.listen(PORT, () => {
      console.log(`✅ Server is running on port ${PORT} (without database)`);
      console.log(`✅ API available at http://localhost:${PORT}/api`);
    });
  });

export default app;
