import api from "../api";

export const becomeSellerApi = async (data) => {
  const response = await api.post("/api/sellers/apply", data);
  return response.data;
};
