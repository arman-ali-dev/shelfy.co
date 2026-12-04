import api from "../api";

export const getAllUsersApi = async () => {
  const response = await api.get("/api/admin/users/all");

  return response.data;
};
