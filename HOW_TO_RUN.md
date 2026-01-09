# 🚀 How to Run the Application

## Method 1: Using PowerShell Scripts (Easiest)

### Step 1: Start Backend
Open PowerShell in the project root and run:
```powershell
.\start-backend.ps1
```

### Step 2: Start Frontend  
Open a **NEW** PowerShell window and run:
```powershell
.\start-frontend.ps1
```

### Step 3: Open Browser
Go to: **http://localhost:3000**

---

## Method 2: Manual Commands

### Terminal 1 - Backend
```bash
cd backend
npm install
npm run dev
```

### Terminal 2 - Frontend
```bash
cd frontend
npm install
npm run dev
```

### Terminal 3 - Seed Products (One Time)
```bash
cd backend
npm run seed
```

---

## What You Should See

### Backend Terminal:
```
Connected to MongoDB
Server is running on port 5000
```

### Frontend Terminal:
```
VITE v5.x.x  ready in xxx ms

➜  Local:   http://localhost:3000/
```

### Browser:
- Homepage with products
- Navigation bar
- Working links

---

## If Something Doesn't Work

### Backend Issues:
1. Check MongoDB is running
2. Check `.env` file exists in backend folder
3. See `TROUBLESHOOTING.md` for detailed help

### Frontend Issues:
1. Make sure backend is running first
2. Check if port 3000 is free
3. See `TROUBLESHOOTING.md` for detailed help

---

## Quick Test

1. ✅ Backend running? → http://localhost:5000/api/health
2. ✅ Frontend running? → http://localhost:3000
3. ✅ Products showing? → Run `npm run seed` in backend

---

## Need More Help?

- See `TROUBLESHOOTING.md` for common errors
- See `SETUP.md` for detailed setup
- Check terminal error messages
