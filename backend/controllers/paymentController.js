import Stripe from 'stripe';
import Order from '../models/Order.js';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

/**
 * Create a Stripe Payment Intent
 */
export const createPaymentIntent = async (order) => {
  try {
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(order.totalPrice * 100), // Convert to cents
      currency: 'usd',
      metadata: {
        orderId: order._id.toString(),
        userId: order.user.toString(),
      },
      automatic_payment_methods: {
        enabled: true,
      },
    });

    return paymentIntent;
  } catch (error) {
    console.error('Stripe payment intent error:', error);
    throw new Error(error.message || 'Failed to create payment intent');
  }
};

/**
 * Confirm payment and update order
 */
export const confirmPayment = async (paymentIntentId, orderId) => {
  try {
    // Retrieve payment intent from Stripe
    const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId);

    if (paymentIntent.status === 'succeeded') {
      // Update order
      const order = await Order.findById(orderId);
      if (!order) {
        throw new Error('Order not found');
      }

      order.isPaid = true;
      order.paidAt = new Date();
      order.paymentResult = {
        id: paymentIntent.id,
        status: paymentIntent.status,
        update_time: new Date().toISOString(),
      };
      order.status = 'processing';
      await order.save();

      return {
        success: true,
        order,
        message: 'Payment confirmed successfully',
      };
    } else {
      return {
        success: false,
        message: `Payment status: ${paymentIntent.status}`,
      };
    }
  } catch (error) {
    console.error('Payment confirmation error:', error);
    throw new Error(error.message || 'Failed to confirm payment');
  }
};

/**
 * Create Stripe Checkout Session (alternative payment method)
 */
export const createCheckoutSession = async (order, user) => {
  try {
    const lineItems = order.orderItems.map((item) => ({
      price_data: {
        currency: 'usd',
        product_data: {
          name: item.name,
          description: `Quantity: ${item.quantity}`,
        },
        unit_amount: Math.round(item.price * 100), // Convert to cents
      },
      quantity: item.quantity,
    }));

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: lineItems,
      mode: 'payment',
      success_url: `${process.env.FRONTEND_URL || 'http://localhost:3000'}/payment?success=true&orderId=${order._id}`,
      cancel_url: `${process.env.FRONTEND_URL || 'http://localhost:3000'}/checkout?canceled=true`,
      customer_email: user.email,
      metadata: {
        orderId: order._id.toString(),
        userId: user._id.toString(),
      },
    });

    return session;
  } catch (error) {
    console.error('Stripe checkout session error:', error);
    throw new Error(error.message || 'Failed to create checkout session');
  }
};

/**
 * Handle Stripe webhook events
 */
export const handleWebhook = async (req, res) => {
  const sig = req.headers['stripe-signature'];
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  let event;

  try {
    event = stripe.webhooks.constructEvent(req.body, sig, webhookSecret);
  } catch (err) {
    console.error('Webhook signature verification failed:', err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  // Handle the event
  switch (event.type) {
    case 'payment_intent.succeeded':
      const paymentIntent = event.data.object;
      await handlePaymentSuccess(paymentIntent);
      break;

    case 'checkout.session.completed':
      const session = event.data.object;
      await handleCheckoutSuccess(session);
      break;

    case 'payment_intent.payment_failed':
      const failedPayment = event.data.object;
      await handlePaymentFailure(failedPayment);
      break;

    default:
      console.log(`Unhandled event type ${event.type}`);
  }

  res.json({ received: true });
};

/**
 * Handle successful payment intent
 */
const handlePaymentSuccess = async (paymentIntent) => {
  try {
    const orderId = paymentIntent.metadata.orderId;
    if (orderId) {
      const order = await Order.findById(orderId);
      if (order && !order.isPaid) {
        order.isPaid = true;
        order.paidAt = new Date();
        order.paymentResult = {
          id: paymentIntent.id,
          status: paymentIntent.status,
          update_time: new Date().toISOString(),
        };
        order.status = 'processing';
        await order.save();
        console.log(`Order ${orderId} marked as paid via webhook`);
      }
    }
  } catch (error) {
    console.error('Error handling payment success:', error);
  }
};

/**
 * Handle successful checkout session
 */
const handleCheckoutSuccess = async (session) => {
  try {
    const orderId = session.metadata.orderId;
    if (orderId) {
      const order = await Order.findById(orderId);
      if (order && !order.isPaid) {
        order.isPaid = true;
        order.paidAt = new Date();
        order.paymentResult = {
          id: session.payment_intent,
          status: 'succeeded',
          update_time: new Date().toISOString(),
        };
        order.status = 'processing';
        await order.save();
        console.log(`Order ${orderId} marked as paid via checkout webhook`);
      }
    }
  } catch (error) {
    console.error('Error handling checkout success:', error);
  }
};

/**
 * Handle payment failure
 */
const handlePaymentFailure = async (paymentIntent) => {
  try {
    const orderId = paymentIntent.metadata.orderId;
    if (orderId) {
      const order = await Order.findById(orderId);
      if (order) {
        order.status = 'cancelled';
        await order.save();
        console.log(`Order ${orderId} marked as cancelled due to payment failure`);
      }
    }
  } catch (error) {
    console.error('Error handling payment failure:', error);
  }
};
