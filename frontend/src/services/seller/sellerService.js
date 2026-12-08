import api from "../api";

export const fetchProfileApi = async () => {
  const response = await api.get("/api/sellers/profile");

  return response.data;
};

export const updateSellerApi = async (data) => {
  const response = await api.put("/api/sellers/profile", data);

  return response.data;
};
