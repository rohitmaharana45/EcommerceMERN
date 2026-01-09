import axiosInstance from './axios';

export const createOrder = async (orderData) => {
  const response = await axiosInstance.post('/orders', orderData);
  return response.data;
};

export const getOrders = async () => {
  const response = await axiosInstance.get('/orders');
  return response.data;
};

export const getOrderById = async (id) => {
  const response = await axiosInstance.get(`/orders/${id}`);
  return response.data;
};

export const updateOrderStatus = async (id, status) => {
  const response = await axiosInstance.put(`/orders/${id}`, { status });
  return response.data;
};

// Also export as object for backward compatibility
export const orderApi = {
  createOrder,
  getOrders,
  getOrderById,
  updateOrderStatus,
};
