import api from "../api";

export const createOrderApi = async (addressId) => {
  const response = await api.post("/api/orders/checkout", { addressId });
  return response.data;
};

export const fetchOrdersApi = async () => {
  const response = await api.get("/api/orders/all");
  return response.data;
};

export const fetchOrderDetailsApi = async (orderId, orderItemId) => {
  const response = await api.get(`/api/orders/${orderId}/${orderItemId}`);
  return response.data;
};

export const cancelOrderApi = async (orderId) => {
  const response = await api.put(`/api/orders/${orderId}/cancel`);
};
