# Payment Gateway Integration (Stripe)

This backend includes Stripe payment gateway integration for processing payments.

## Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Get Stripe API Keys

1. Sign up for a Stripe account at https://stripe.com
2. Get your API keys from the Stripe Dashboard:
   - **Test Mode**: Use test keys for development
   - **Live Mode**: Use live keys for production

### 3. Environment Variables

Add these to your `.env` file:

```env
# Stripe Configuration
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key_here
STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key_here
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret_here
FRONTEND_URL=http://localhost:3000
```

### 4. Webhook Setup

For production, you need to set up Stripe webhooks:

1. Go to Stripe Dashboard → Developers → Webhooks
2. Add endpoint: `https://yourdomain.com/api/payment/webhook`
3. Select events to listen to:
   - `payment_intent.succeeded`
   - `payment_intent.payment_failed`
   - `checkout.session.completed`
4. Copy the webhook signing secret to `STRIPE_WEBHOOK_SECRET`

For local development, use Stripe CLI:
```bash
stripe listen --forward-to localhost:5000/api/payment/webhook
```

## API Endpoints

### 1. Create Order and Payment Intent
**POST** `/api/payment/create-order-and-payment`

Creates an order and payment intent in one request.

**Request Body:**
```json
{
  "orderItems": [...],
  "shippingAddress": {
    "address": "123 Main St",
    "city": "New York",
    "postalCode": "10001",
    "country": "USA"
  },
  "paymentMethod": "card",
  "totalPrice": 99.99
}
```

**Response:**
```json
{
  "order": {...},
  "clientSecret": "pi_xxx_secret_xxx",
  "orderId": "order_id"
}
```

### 2. Create Payment Intent (for existing order)
**POST** `/api/payment/create-payment-intent`

**Request Body:**
```json
{
  "orderId": "order_id"
}
```

**Response:**
```json
{
  "clientSecret": "pi_xxx_secret_xxx",
  "orderId": "order_id"
}
```

### 3. Confirm Payment
**POST** `/api/payment/confirm`

**Request Body:**
```json
{
  "paymentIntentId": "pi_xxx",
  "orderId": "order_id"
}
```

### 4. Create Checkout Session (Alternative Method)
**POST** `/api/payment/create-checkout-session`

Creates a Stripe Checkout Session (redirects to Stripe hosted page).

**Request Body:**
```json
{
  "orderId": "order_id"
}
```

**Response:**
```json
{
  "sessionId": "cs_xxx",
  "url": "https://checkout.stripe.com/..."
}
```

### 5. Webhook Endpoint
**POST** `/api/payment/webhook`

Handles Stripe webhook events (automatically updates order status).

## Payment Flow Options

### Option 1: Payment Intent (Recommended)
1. Create order and payment intent: `POST /api/payment/create-order-and-payment`
2. Use `clientSecret` with Stripe.js on frontend
3. Confirm payment: `POST /api/payment/confirm`
4. Webhook automatically updates order status

### Option 2: Stripe Checkout
1. Create order: `POST /api/orders`
2. Create checkout session: `POST /api/payment/create-checkout-session`
3. Redirect user to `url` from response
4. Stripe handles payment and redirects back
5. Webhook automatically updates order status

## Frontend Integration

### Using Stripe.js (Payment Intent)

```javascript
import { loadStripe } from '@stripe/stripe-js';

const stripe = await loadStripe('pk_test_your_publishable_key');

// Create order and get client secret
const response = await fetch('/api/payment/create-order-and-payment', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(orderData)
});

const { clientSecret } = await response.json();

// Confirm payment
const result = await stripe.confirmCardPayment(clientSecret, {
  payment_method: {
    card: cardElement,
    billing_details: { name: 'Customer Name' }
  }
});

if (result.error) {
  console.error(result.error);
} else {
  // Payment succeeded
  await fetch('/api/payment/confirm', {
    method: 'POST',
    body: JSON.stringify({
      paymentIntentId: result.paymentIntent.id,
      orderId: orderId
    })
  });
}
```

## Testing

Use Stripe test cards:
- **Success**: `4242 4242 4242 4242`
- **Decline**: `4000 0000 0000 0002`
- **3D Secure**: `4000 0025 0000 3155`

Use any future expiry date, any 3-digit CVC, and any ZIP code.

## Security Notes

1. Never expose your `STRIPE_SECRET_KEY` in frontend code
2. Always verify webhook signatures
3. Use HTTPS in production
4. Validate all payment data server-side
5. Keep webhook secret secure
