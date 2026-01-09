import express from 'express';
import Order from '../models/Order.js';
import Cart from '../models/Cart.js';
import { protect } from '../middleware/auth.js';
import { createPaymentIntent, confirmPayment, createCheckoutSession, handleWebhook } from '../controllers/paymentController.js';

const router = express.Router();

// Webhook route (raw body is handled in server.js before JSON parser)
router.post('/webhook', handleWebhook);

// All other routes require authentication
router.use(protect);

// @route   POST /api/payment/create-payment-intent
// @desc    Create Stripe payment intent
// @access  Private
router.post('/create-payment-intent', async (req, res) => {
  try {
    const { orderId } = req.body;

    const order = await Order.findById(orderId);
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    // Check if order belongs to user
    if (order.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const paymentIntent = await createPaymentIntent(order);
    res.json({ clientSecret: paymentIntent.client_secret, orderId: order._id });
  } catch (error) {
    console.error('Payment intent error:', error);
    res.status(500).json({ message: error.message || 'Failed to create payment intent' });
  }
});

// @route   POST /api/payment/confirm
// @desc    Confirm payment and update order
// @access  Private
router.post('/confirm', async (req, res) => {
  try {
    const { paymentIntentId, orderId } = req.body;

    const order = await Order.findById(orderId);
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    // Check if order belongs to user
    if (order.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const result = await confirmPayment(paymentIntentId, orderId);
    res.json(result);
  } catch (error) {
    console.error('Payment confirmation error:', error);
    res.status(500).json({ message: error.message || 'Payment confirmation failed' });
  }
});

// @route   POST /api/payment/create-checkout-session
// @desc    Create Stripe Checkout Session (alternative method)
// @access  Private
router.post('/create-checkout-session', async (req, res) => {
  try {
    const { orderId } = req.body;

    const order = await Order.findById(orderId).populate('orderItems.product');
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    // Check if order belongs to user
    if (order.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const session = await createCheckoutSession(order, req.user);
    res.json({ sessionId: session.id, url: session.url });
  } catch (error) {
    console.error('Checkout session error:', error);
    res.status(500).json({ message: error.message || 'Failed to create checkout session' });
  }
});

// @route   POST /api/payment/create-order-and-payment
// @desc    Create order and payment intent in one request
// @access  Private
router.post('/create-order-and-payment', async (req, res) => {
  try {
    const { orderItems, shippingAddress, paymentMethod, totalPrice } = req.body;

    // Get items from cart if not provided
    let items = orderItems;
    if (!items || items.length === 0) {
      const cart = await Cart.findOne({ user: req.user._id }).populate('items.product');
      if (!cart || cart.items.length === 0) {
        return res.status(400).json({ message: 'Cart is empty' });
      }
      items = cart.items.map((item) => ({
        product: item.product._id,
        name: item.product.name,
        quantity: item.quantity,
        price: item.price,
      }));
    }

    // Create order
    const order = await Order.create({
      user: req.user._id,
      orderItems: items,
      shippingAddress,
      paymentMethod: paymentMethod || 'card',
      totalPrice: totalPrice || items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    });

    // Create payment intent
    const paymentIntent = await createPaymentIntent(order);

    // Clear cart
    const cart = await Cart.findOne({ user: req.user._id });
    if (cart) {
      cart.items = [];
      await cart.save();
    }

    res.status(201).json({
      order,
      clientSecret: paymentIntent.client_secret,
      orderId: order._id,
    });
  } catch (error) {
    console.error('Create order and payment error:', error);
    res.status(500).json({ message: error.message || 'Failed to create order and payment' });
  }
});

export default router;
