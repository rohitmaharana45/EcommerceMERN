import axiosInstance from './axios';

export const paymentApi = {
  // Create order and payment intent in one request
  createOrderAndPayment: async (orderData) => {
    const response = await axiosInstance.post('/payment/create-order-and-payment', orderData);
    return response.data;
  },

  // Create payment intent for existing order
  createPaymentIntent: async (orderId) => {
    const response = await axiosInstance.post('/payment/create-payment-intent', { orderId });
    return response.data;
  },

  // Confirm payment
  confirmPayment: async (paymentIntentId, orderId) => {
    const response = await axiosInstance.post('/payment/confirm', {
      paymentIntentId,
      orderId,
    });
    return response.data;
  },

  // Create Stripe Checkout Session
  createCheckoutSession: async (orderId) => {
    const response = await axiosInstance.post('/payment/create-checkout-session', { orderId });
    return response.data;
  },
};
