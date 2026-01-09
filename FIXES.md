# 🔧 Fixes Applied

## Issues Fixed

### 1. Backend Server Issues
- ✅ Added default MongoDB URI if .env is missing
- ✅ Created nodemon.json for better dev server configuration
- ✅ Improved error messages

### 2. Frontend Issues
- ✅ Fixed import path in main.jsx

## How to Run Now

### Backend (Terminal 1)
```bash
cd backend
npm run dev
```

**If you see MongoDB connection error:**
- Make sure MongoDB is running
- Or update `.env` file with your MongoDB Atlas connection string

### Frontend (Terminal 2)
```bash
cd frontend
npm run dev
```

## Common Errors & Solutions

### Error: "Cannot find module"
**Solution:** Run `npm install` in the folder

### Error: "MongoDB connection error"
**Solutions:**
1. Start MongoDB: `net start MongoDB` (Windows)
2. Or use MongoDB Atlas (cloud) - update MONGO_URI in .env

### Error: "Port already in use"
**Solutions:**
1. Close other applications using port 5000 or 3000
2. Or change ports in .env and vite.config.js

### Error: "npm run dev not found"
**Solution:** Make sure you're in the correct folder (backend or frontend)

## Quick Test

1. Backend should show: "Server is running on port 5000"
2. Frontend should show: "Local: http://localhost:3000/"
3. Open browser to http://localhost:3000

## Still Having Issues?

1. Check if Node.js is installed: `node --version`
2. Check if npm is installed: `npm --version`
3. Make sure you're in the correct directory
4. Check the error messages in the terminal
