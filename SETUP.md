# Complete Setup Guide - E-Commerce MERN Application

Follow these steps to get your e-commerce application running.

## Prerequisites

Before starting, make sure you have installed:
- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **MongoDB** - [Download](https://www.mongodb.com/try/download/community) OR use [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) (free cloud database)
- **Git** (optional)

## Step 1: Install Backend Dependencies

1. Open terminal/command prompt
2. Navigate to backend folder:
   ```bash
   cd backend
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

## Step 2: Setup Backend Environment Variables

1. Create a `.env` file in the `backend` folder:
   ```bash
   # In backend folder
   touch .env
   # OR on Windows, create a new file named .env
   ```

2. Add these variables to `.env`:
   ```env
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/ecommerce
   JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
   JWT_EXPIRE=7d

   # Stripe Payment (Optional - for payment features)
   # Get keys from https://dashboard.stripe.com/test/apikeys
   STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key_here
   STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key_here
   STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret_here
   FRONTEND_URL=http://localhost:3000
   ```

### MongoDB Setup Options:

**Option A: Local MongoDB**
- Install MongoDB locally
- Start MongoDB service
- Use: `MONGO_URI=mongodb://localhost:27017/ecommerce`

**Option B: MongoDB Atlas (Cloud - Recommended)**
1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account
3. Create a cluster (free tier)
4. Get connection string
5. Use: `MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/ecommerce?retryWrites=true&w=majority`

## Step 3: Install Frontend Dependencies

1. Open a NEW terminal/command prompt
2. Navigate to frontend folder:
   ```bash
   cd frontend
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

## Step 4: Start MongoDB

**If using local MongoDB:**
```bash
# On Windows
net start MongoDB

# On Mac/Linux
mongod
```

**If using MongoDB Atlas:** No need to start anything, it's cloud-based!

## Step 5: Seed Sample Products (Optional but Recommended)

1. Make sure backend dependencies are installed
2. Run the seed script:
   ```bash
   cd backend
   node seed.js
   ```

This will create sample products with images so you can test the application.

## Step 6: Start Backend Server

1. In the backend terminal:
   ```bash
   cd backend
   npm run dev
   ```

You should see:
```
Connected to MongoDB
Server is running on port 5000
```

✅ Backend is running at: `http://localhost:5000`

## Step 7: Start Frontend Server

1. Open a NEW terminal/command prompt
2. Navigate to frontend:
   ```bash
   cd frontend
   npm run dev
   ```

You should see:
```
VITE v5.x.x  ready in xxx ms

➜  Local:   http://localhost:3000/
```

✅ Frontend is running at: `http://localhost:3000`

## Step 8: Test the Application

1. Open browser and go to: `http://localhost:3000`
2. You should see the homepage
3. Try these:
   - Click "Register" to create an account
   - Login with your account
   - Browse products
   - Add products to cart
   - Go to checkout

## Troubleshooting

### Backend won't start
- ✅ Check if MongoDB is running (if using local)
- ✅ Check if port 5000 is available
- ✅ Verify `.env` file exists and has correct values
- ✅ Check MongoDB connection string

### Frontend won't start
- ✅ Check if port 3000 is available
- ✅ Verify all dependencies are installed (`npm install`)
- ✅ Check if backend is running (frontend needs backend API)

### "Cannot connect to MongoDB"
- ✅ Check MongoDB is running
- ✅ Verify `MONGO_URI` in `.env` is correct
- ✅ If using Atlas, check IP whitelist and credentials

### "No products showing"
- ✅ Run the seed script: `node backend/seed.js`
- ✅ Check browser console for errors
- ✅ Verify backend is running

### CORS errors
- ✅ Make sure backend is running on port 5000
- ✅ Check `vite.config.js` proxy settings

## Quick Start Commands Summary

```bash
# Terminal 1 - Backend
cd backend
npm install
# Create .env file with MongoDB URI
npm run dev

# Terminal 2 - Frontend  
cd frontend
npm install
npm run dev

# Terminal 3 - Seed Products (one time)
cd backend
node seed.js
```

## Default Test Account (after seeding)

The seed script creates an admin account:
- **Email:** admin@example.com
- **Password:** admin123

## Next Steps

1. ✅ Application is running
2. ✅ Create your own products via API or admin panel
3. ✅ Customize the design
4. ✅ Add your own product images
5. ✅ Set up Stripe for payments (optional)

## Need Help?

- Check browser console for errors
- Check backend terminal for server errors
- Verify all environment variables are set
- Make sure MongoDB is accessible
