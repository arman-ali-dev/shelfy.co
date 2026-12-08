import api from "../api";

export const createProductApi = async (data) => {
  const response = await api.post("/api/seller/products", data);

  return response.data;
};

export const fetchProductApi = async () => {
  const response = await api.get("/api/seller/products/all");

  return response.data;
};

export const deleteProductApi = async (id) => {
  const response = await api.delete(`/api/seller/products/${id}`);
};
