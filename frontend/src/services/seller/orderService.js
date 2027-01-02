import api from "../api";

export const fetchOrdersApi = async () => {
  const response = await api.get("/api/seller/orders/all");
  return response.data;
};

export const updateOrderStatusApi = async (orderId, status) => {
  const response = await api.patch(
    `/api/seller/orders/${orderId}/status`,
    {},
    {
      params: { status },
    },
  );
};
