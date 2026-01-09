# E-Commerce MERN Stack Application

A full-stack e-commerce application built with MongoDB, Express, React, and Node.js.

## Features

- User authentication (Register, Login, Logout)
- Product browsing and search
- Shopping cart functionality
- Order management
- **Payment gateway integration (Stripe)**
- User dashboard
- Admin panel (for product management)
- Responsive design

## Tech Stack

### Frontend
- React 18
- Redux Toolkit for state management
- React Router for routing
- Axios for API calls
- Vite as build tool

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT for authentication
- bcryptjs for password hashing
- Stripe for payment processing

## Project Structure

```
EcommerceMERN/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   ├── app/
│   │   ├── components/
│   │   ├── features/
│   │   ├── pages/
│   │   ├── routes/
│   │   ├── styles/
│   │   └── utils/
│   └── package.json
│
└── backend/
    ├── models/
    ├── routes/
    ├── controllers/
    ├── middleware/
    ├── utils/
    ├── server.js
    └── package.json
```

## Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRE=7d

# Stripe Payment Gateway
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key_here
STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key_here
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret_here
FRONTEND_URL=http://localhost:3000
```

4. Start the server:
```bash
npm run dev
```

The backend server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user
- `POST /api/auth/logout` - Logout user

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `GET /api/products/search?q=query` - Search products
- `POST /api/products` - Create product (Admin only)
- `PUT /api/products/:id` - Update product (Admin only)
- `DELETE /api/products/:id` - Delete product (Admin only)

### Cart
- `GET /api/cart` - Get user's cart
- `POST /api/cart` - Add item to cart
- `PUT /api/cart/:itemId` - Update cart item
- `DELETE /api/cart/:itemId` - Remove item from cart
- `DELETE /api/cart` - Clear cart

### Orders
- `POST /api/orders` - Create new order
- `GET /api/orders` - Get user's orders
- `GET /api/orders/:id` - Get single order
- `PUT /api/orders/:id` - Update order status

### Payment (Stripe)
- `POST /api/payment/create-order-and-payment` - Create order and payment intent
- `POST /api/payment/create-payment-intent` - Create payment intent for existing order
- `POST /api/payment/confirm` - Confirm payment
- `POST /api/payment/create-checkout-session` - Create Stripe Checkout session
- `POST /api/payment/webhook` - Stripe webhook endpoint

## Usage

1. Start MongoDB (if using local instance)
2. Start the backend server
3. Start the frontend development server
4. Open `http://localhost:3000` in your browser
5. Register a new account or login
6. Browse products and add them to cart
7. Proceed to checkout and place an order

## Environment Variables

Make sure to set up the following environment variables in the backend `.env` file:

- `PORT` - Server port (default: 5000)
- `MONGO_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for JWT tokens
- `JWT_EXPIRE` - JWT token expiration time
- `STRIPE_SECRET_KEY` - Stripe secret key (get from Stripe Dashboard)
- `STRIPE_PUBLISHABLE_KEY` - Stripe publishable key (for frontend)
- `STRIPE_WEBHOOK_SECRET` - Stripe webhook signing secret
- `FRONTEND_URL` - Frontend URL for redirects

## Payment Gateway Setup

This application uses **Stripe** for payment processing. See `backend/README_PAYMENT.md` for detailed setup instructions.

Quick setup:
1. Sign up at https://stripe.com
2. Get your API keys from Stripe Dashboard
3. Add keys to `.env` file
4. For webhooks, use Stripe CLI for local development: `stripe listen --forward-to localhost:5000/api/payment/webhook`

## License

MIT
