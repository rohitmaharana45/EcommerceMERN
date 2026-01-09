import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';
import Product from './models/Product.js';

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/ecommerce';

// Sample products with images
const sampleProducts = [
  {
    name: 'Wireless Headphones',
    description: 'High-quality wireless headphones with noise cancellation and 30-hour battery life. Perfect for music lovers and professionals.',
    price: 99.99,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
    category: 'Electronics',
    stock: 50,
    rating: 4.5,
    numReviews: 120,
  },
  {
    name: 'Smart Watch',
    description: 'Feature-rich smartwatch with fitness tracking, heart rate monitor, and smartphone notifications. Water-resistant design.',
    price: 199.99,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500',
    category: 'Electronics',
    stock: 30,
    rating: 4.7,
    numReviews: 89,
  },
  {
    name: 'Laptop Backpack',
    description: 'Durable laptop backpack with padded compartment, multiple pockets, and ergonomic design. Fits up to 15.6" laptops.',
    price: 49.99,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500',
    category: 'Accessories',
    stock: 75,
    rating: 4.3,
    numReviews: 156,
  },
  {
    name: 'Coffee Maker',
    description: 'Programmable coffee maker with 12-cup capacity, auto-shutoff, and reusable filter. Perfect for your morning brew.',
    price: 79.99,
    image: 'https://images.unsplash.com/photo-1517668808825-bc2f46d8e3e8?w=500',
    category: 'Home & Kitchen',
    stock: 40,
    rating: 4.6,
    numReviews: 203,
  },
  {
    name: 'Running Shoes',
    description: 'Comfortable running shoes with cushioned sole, breathable mesh, and excellent grip. Ideal for daily workouts.',
    price: 89.99,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500',
    category: 'Sports',
    stock: 60,
    rating: 4.4,
    numReviews: 178,
  },
  {
    name: 'Bluetooth Speaker',
    description: 'Portable Bluetooth speaker with 360° sound, 20-hour battery, and waterproof design. Perfect for outdoor adventures.',
    price: 69.99,
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500',
    category: 'Electronics',
    stock: 45,
    rating: 4.5,
    numReviews: 134,
  },
  {
    name: 'Desk Lamp',
    description: 'LED desk lamp with adjustable brightness, color temperature control, and USB charging port. Eye-friendly design.',
    price: 39.99,
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500',
    category: 'Home & Office',
    stock: 80,
    rating: 4.2,
    numReviews: 95,
  },
  {
    name: 'Yoga Mat',
    description: 'Premium yoga mat with non-slip surface, extra thick padding, and carrying strap. Perfect for yoga and fitness.',
    price: 29.99,
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=500',
    category: 'Sports',
    stock: 100,
    rating: 4.6,
    numReviews: 267,
  },
  {
    name: 'Wireless Mouse',
    description: 'Ergonomic wireless mouse with precision tracking, long battery life, and comfortable grip. Compatible with all devices.',
    price: 24.99,
    image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=500',
    category: 'Electronics',
    stock: 120,
    rating: 4.3,
    numReviews: 312,
  },
  {
    name: 'Water Bottle',
    description: 'Stainless steel water bottle with double-wall insulation, leak-proof lid, and 32oz capacity. Keeps drinks cold/hot for hours.',
    price: 19.99,
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500',
    category: 'Accessories',
    stock: 150,
    rating: 4.7,
    numReviews: 445,
  },
];

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB');

    // Clear existing data (optional - comment out if you want to keep existing data)
    await Product.deleteMany({});
    console.log('Cleared existing products');

    // Create admin user if doesn't exist
    const adminExists = await User.findOne({ email: 'admin@example.com' });
    if (!adminExists) {
      await User.create({
        name: 'Admin User',
        email: 'admin@example.com',
        password: 'admin123',
        role: 'admin',
      });
      console.log('Admin user created: admin@example.com / admin123');
    }

    // Insert sample products
    const products = await Product.insertMany(sampleProducts);
    console.log(`✅ Seeded ${products.length} products successfully!`);

    console.log('\n📦 Sample Products Created:');
    products.forEach((product, index) => {
      console.log(`${index + 1}. ${product.name} - $${product.price}`);
    });

    console.log('\n✅ Database seeding completed!');
    console.log('\nYou can now:');
    console.log('1. Start the backend: npm run dev');
    console.log('2. Start the frontend: cd ../frontend && npm run dev');
    console.log('3. Login with: admin@example.com / admin123');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
