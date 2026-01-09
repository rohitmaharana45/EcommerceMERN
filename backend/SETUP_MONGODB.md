# MongoDB Setup Guide

## Option 1: MongoDB Atlas (Cloud - Recommended) ⭐

**Easiest option - no installation needed!**

1. Go to https://www.mongodb.com/cloud/atlas
2. Sign up for free account
3. Create a free cluster (M0 - Free tier)
4. Click "Connect" → "Connect your application"
5. Copy the connection string
6. Update `.env` file:
   ```env
   MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/ecommerce?retryWrites=true&w=majority
   ```
7. Replace `username` and `password` with your database user credentials
8. Add your IP to whitelist (or use 0.0.0.0/0 for all IPs in development)

**Done!** No need to install or start anything.

---

## Option 2: Local MongoDB

### Windows Installation

1. Download MongoDB: https://www.mongodb.com/try/download/community
2. Install MongoDB Community Server
3. Start MongoDB service:
   ```powershell
   net start MongoDB
   ```
4. Verify it's running:
   ```powershell
   Get-Service MongoDB
   ```

### Mac Installation

```bash
# Using Homebrew
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

### Linux Installation

```bash
# Ubuntu/Debian
sudo apt-get install mongodb
sudo systemctl start mongodb
sudo systemctl enable mongodb
```

---

## Verify MongoDB is Running

### Windows
```powershell
net start MongoDB
# Should show: "The MongoDB service was started successfully."
```

### Check Connection
```bash
# Test connection
mongosh
# Or
mongo
```

---

## Update .env File

After setting up MongoDB, update your `.env` file:

**For Local MongoDB:**
```env
MONGO_URI=mongodb://localhost:27017/ecommerce
```

**For MongoDB Atlas:**
```env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/ecommerce?retryWrites=true&w=majority
```

---

## Troubleshooting

### "MongoDB service not found"
- MongoDB is not installed
- Install from: https://www.mongodb.com/try/download/community

### "Cannot connect to MongoDB"
- Check if service is running: `net start MongoDB`
- Check if port 27017 is available
- Verify connection string in `.env`

### "Authentication failed" (Atlas)
- Check username and password
- Make sure IP is whitelisted
- Verify connection string format

---

## Quick Start (Atlas)

1. Sign up: https://www.mongodb.com/cloud/atlas
2. Create cluster (free tier)
3. Create database user
4. Get connection string
5. Add to `.env` file
6. Restart backend server

**That's it!** No installation needed.
