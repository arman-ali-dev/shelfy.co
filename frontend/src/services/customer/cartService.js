import api from "../api";

export const addItemToCartApi = async (productId, data) => {
  const response = await api.post(`/api/carts/add/${productId}`, data);
  return response.data;
};

export const fetchCartApi = async () => {
  const response = await api.get("/api/carts");
  return response.data;
};

export const updateCartItemApi = async (id, data) => {
  const response = await api.patch(`/api/carts/${id}`, data);
  return response.data;
};

export const removeItemFromCartApi = async (cartItemId) => {
  const response = await api.delete(`/api/carts/remove/${cartItemId}`);
};
