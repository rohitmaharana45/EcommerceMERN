# 🚀 Quick Start Guide

Get your e-commerce app running in 5 minutes!

## Prerequisites Check
- ✅ Node.js installed? Run: `node --version`
- ✅ MongoDB installed or Atlas account ready?

## Step-by-Step Setup

### 1️⃣ Backend Setup (Terminal 1)

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Create .env file (copy this content)
# Windows: type nul > .env
# Mac/Linux: touch .env
```

**Add to `.env` file:**
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=mysecretkey123
JWT_EXPIRE=7d
```

**Start MongoDB (if local):**
- Windows: `net start MongoDB`
- Mac/Linux: `mongod` (in separate terminal)

**Start backend:**
```bash
npm run dev
```
✅ Should see: "Server is running on port 5000"

### 2️⃣ Seed Products (Terminal 2 - One Time)

```bash
cd backend
node seed.js
```
✅ Should see: "Seeded 10 products successfully!"

### 3️⃣ Frontend Setup (Terminal 3)

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Start frontend
npm run dev
```
✅ Should see: "Local: http://localhost:3000/"

### 4️⃣ Open Browser

Go to: **http://localhost:3000**

## 🎉 You're Done!

**Test Account (created by seed script):**
- Email: `admin@example.com`
- Password: `admin123`

## Common Issues

**Backend not starting?**
- Check MongoDB is running
- Check port 5000 is free
- Verify `.env` file exists

**Frontend not starting?**
- Check port 3000 is free
- Make sure backend is running first

**No products showing?**
- Run: `node backend/seed.js`

## Need More Details?

See `SETUP.md` for complete instructions.
