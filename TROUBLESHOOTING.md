# 🔧 Troubleshooting Guide

## Quick Diagnosis

### Step 1: Check Node.js
```bash
node --version
```
Should show v14 or higher. If not, install Node.js.

### Step 2: Check Dependencies
```bash
# Backend
cd backend
npm install

# Frontend  
cd frontend
npm install
```

### Step 3: Check .env File
```bash
# Backend folder should have .env file
cd backend
# Check if .env exists
dir .env
```

If missing, create `.env` with:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=mysecretkey123
JWT_EXPIRE=7d
```

## Common Errors

### ❌ "npm run dev" command not found
**Problem:** Script not defined or wrong directory

**Solution:**
```bash
# Make sure you're in backend or frontend folder
cd backend
npm run dev

# OR
cd frontend  
npm run dev
```

### ❌ "Cannot find module"
**Problem:** Dependencies not installed

**Solution:**
```bash
npm install
```

### ❌ "MongoDB connection error"
**Problem:** MongoDB not running or wrong connection string

**Solutions:**

**Option 1: Start Local MongoDB**
```bash
# Windows
net start MongoDB

# Mac/Linux
mongod
```

**Option 2: Use MongoDB Atlas (Cloud)**
1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account
3. Get connection string
4. Update `.env`:
```env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/ecommerce
```

### ❌ "Port 5000 already in use"
**Problem:** Another app using port 5000

**Solution:**
```bash
# Windows - Find what's using port 5000
netstat -ano | findstr :5000

# Kill the process or change port in .env
PORT=5001
```

### ❌ "Port 3000 already in use"
**Problem:** Another app using port 3000

**Solution:**
Change port in `frontend/vite.config.js`:
```js
server: {
  port: 3001,  // Change from 3000
}
```

### ❌ Frontend shows "Cannot connect to backend"
**Problem:** Backend not running or CORS issue

**Solution:**
1. Make sure backend is running on port 5000
2. Check `vite.config.js` proxy settings
3. Verify backend shows: "Server is running on port 5000"

### ❌ "SyntaxError: Unexpected token"
**Problem:** Node.js version too old or ES modules issue

**Solution:**
```bash
# Check Node version
node --version

# Should be v14+ for ES modules
# Update Node.js if needed
```

## Step-by-Step Fix

### If Backend Won't Start:

1. **Check .env file exists:**
   ```bash
   cd backend
   dir .env
   ```

2. **Create .env if missing:**
   ```bash
   # Copy this content to .env file
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/ecommerce
   JWT_SECRET=mysecretkey123
   JWT_EXPIRE=7d
   ```

3. **Reinstall dependencies:**
   ```bash
   cd backend
   rm -rf node_modules
   npm install
   ```

4. **Test server:**
   ```bash
   npm run dev
   ```

### If Frontend Won't Start:

1. **Check dependencies:**
   ```bash
   cd frontend
   npm install
   ```

2. **Clear cache and reinstall:**
   ```bash
   rm -rf node_modules
   rm package-lock.json
   npm install
   ```

3. **Test frontend:**
   ```bash
   npm run dev
   ```

## Verification Checklist

- [ ] Node.js installed (`node --version`)
- [ ] npm installed (`npm --version`)
- [ ] Backend dependencies installed (`cd backend && npm install`)
- [ ] Frontend dependencies installed (`cd frontend && npm install`)
- [ ] `.env` file exists in backend folder
- [ ] MongoDB running (local or Atlas)
- [ ] Port 5000 available (backend)
- [ ] Port 3000 available (frontend)
- [ ] No firewall blocking ports

## Still Not Working?

1. **Check error messages carefully** - they usually tell you what's wrong
2. **Check terminal output** - look for red error messages
3. **Verify file paths** - make sure you're in the right directory
4. **Check Node.js version** - should be v14 or higher

## Test Commands

```bash
# Test backend can start
cd backend
node server.js

# Test frontend can start  
cd frontend
npm run dev

# Check if ports are free
# Windows
netstat -ano | findstr :5000
netstat -ano | findstr :3000
```
