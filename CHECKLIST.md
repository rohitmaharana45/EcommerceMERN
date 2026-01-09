# ✅ Setup Checklist

Use this checklist to ensure everything is set up correctly.

## Backend Setup

- [ ] Node.js installed (`node --version`)
- [ ] Navigated to `backend` folder
- [ ] Ran `npm install`
- [ ] Created `.env` file in `backend` folder
- [ ] Added MongoDB URI to `.env`
- [ ] Added JWT_SECRET to `.env`
- [ ] MongoDB is running (local or Atlas)
- [ ] Backend starts successfully (`npm run dev`)
- [ ] See "Server is running on port 5000" message

## Database Seeding

- [ ] Ran `npm run seed` or `node seed.js`
- [ ] See "Seeded 10 products successfully!" message
- [ ] Products appear in database

## Frontend Setup

- [ ] Navigated to `frontend` folder
- [ ] Ran `npm install`
- [ ] Frontend starts successfully (`npm run dev`)
- [ ] See "Local: http://localhost:3000/" message

## Testing

- [ ] Open browser to http://localhost:3000
- [ ] Homepage loads without errors
- [ ] Can see products on homepage
- [ ] Can click "Register" button
- [ ] Can create new account
- [ ] Can login with account
- [ ] Can add products to cart
- [ ] Can view cart

## Images

✅ **Images are included!** The seed script adds products with real image URLs from Unsplash.

- Products use placeholder images by default if no image URL is provided
- Seed script includes 10 products with real images
- You can add your own images by:
  1. Uploading to a service (Cloudinary, AWS S3, etc.)
  2. Adding image URLs to products via API
  3. Or storing images in `public` folder and using relative paths

## What's Working

✅ User registration and login
✅ Product browsing
✅ Shopping cart
✅ Order creation
✅ Payment gateway (Stripe) - requires Stripe keys
✅ Admin functionality
✅ Responsive design

## Next Steps After Setup

1. ✅ Test all features
2. ✅ Customize product images (add your own)
3. ✅ Add more products via API
4. ✅ Set up Stripe for payments (optional)
5. ✅ Customize styling
6. ✅ Deploy to production

## Need Help?

- Check `SETUP.md` for detailed instructions
- Check `QUICK_START.md` for quick reference
- Check browser console for errors
- Check backend terminal for server errors
