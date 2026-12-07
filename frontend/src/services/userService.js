import api from "./api";

export const fetchProfileApi = async () => {
  const response = await api.get("/api/users/profile");

  return response.data;
};

export const editProfileApi = async (data) => {
  const response = await api.put("/api/users", data);

  return response.data;
};
