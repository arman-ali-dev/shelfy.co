import api from "../api";

export const addItemToWishlistApi = async (productId) => {
  const response = await api.post(`/api/wishlists/${productId}`);
  return response.data;
};

export const checkIsProductInWishlistApi = async (productId) => {
  const response = await api.get(`/api/wishlists/${productId}/check`);
  return response.data;
};

export const removeItemFromWishlistApi = async (productId) => {
  const response = await api.delete(`/api/wishlists/${productId}`);
};

export const fetchWishlistItemsApi = async () => {
  const response = await api.get("/api/wishlists/all");
  console.log(response);

  return response.data;
};
