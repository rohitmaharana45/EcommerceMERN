# 🔧 Fix: MongoDB Connection Error

## The Problem

Your backend is trying to connect to MongoDB but it's not running. The server hangs waiting for connection.

## Quick Fix (Choose One)

### ✅ Option 1: Use MongoDB Atlas (Easiest - 2 minutes)

**No installation needed!**

1. Go to: https://www.mongodb.com/cloud/atlas
2. Click "Try Free" and sign up
3. Create a free cluster (M0 - Free tier)
4. Click "Connect" → "Connect your application"
5. Copy the connection string
6. Open `backend/.env` file
7. Replace `MONGO_URI` with your Atlas connection string:
   ```env
   MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/ecommerce
   ```
8. Replace `username` and `password` with your database user
9. In Atlas dashboard, go to "Network Access" and add IP `0.0.0.0/0` (for development)
10. Restart backend: `npm run dev`

**Done!** Your backend will now connect to cloud MongoDB.

---

### ✅ Option 2: Install Local MongoDB

**Windows:**
1. Download: https://www.mongodb.com/try/download/community
2. Install MongoDB Community Server
3. Start service:
   ```powershell
   net start MongoDB
   ```
4. Restart backend: `npm run dev`

**Mac:**
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

---

## What Changed

I've updated the server to:
- ✅ Show better error messages
- ✅ Timeout faster (5 seconds instead of 30)
- ✅ Start server even if MongoDB fails (for testing)
- ✅ Provide clear solutions in error messages

---

## After Fixing

You should see:
```
✅ Connected to MongoDB
✅ Server is running on port 5000
✅ API available at http://localhost:5000/api
```

---

## Still Having Issues?

1. Check MongoDB is running: `net start MongoDB` (Windows)
2. Check `.env` file has correct `MONGO_URI`
3. Try MongoDB Atlas (cloud) - it's easier!
4. See `backend/SETUP_MONGODB.md` for detailed instructions
