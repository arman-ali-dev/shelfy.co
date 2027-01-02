import api from "../api";

export const fetchProductApi = async () => {
  const response = await api.get("/api/products/all");
  return response.data;
};

export const fetchBestSellerProductsApi = async () => {
  const response = await api.get("/api/products/best-seller");
  return response.data;
};

export const fetchFeaturedProductsApi = async () => {
  const response = await api.get("/api/products/featured");
  return response.data;
};

export const fetchProductDetailsApi = async (id) => {
  const response = await api.get(`/api/products/${id}`);
  return response.data;
};

export const fetchSimilarProductsApi = async (id) => {
  const response = await api.get(`/api/products/${id}/similar`);
  return response.data;
};

export const fetchProductsByCategoryApi = async (categoryId) => {
  const response = await api.get(`/api/products/category/${categoryId}`);
  return response.data;
};
