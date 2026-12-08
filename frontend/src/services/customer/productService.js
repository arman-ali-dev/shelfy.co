import api from "../api";

export const fetchProductApi = async () => {
  const response = await api.get("/api/products/all");

  return response.data;
};
