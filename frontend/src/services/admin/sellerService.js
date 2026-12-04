import api from "../api";

export const getAllSellersApi = async () => {
  const response = await api.get("/api/admin/sellers/all");

  return response.data;
};
