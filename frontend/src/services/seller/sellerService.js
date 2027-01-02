import api from "../api";

export const fetchProfileApi = async () => {
  const response = await api.get("/api/seller/profile");

  return response.data;
};

export const updateSellerApi = async (data) => {
  const response = await api.put("/api/seller/profile", data);

  return response.data;
};
