import api from "../api";

export const addAddressApi = async (data) => {
  const response = await api.post("/api/addresses", data);
  return response.data;
};

export const fetchAddressesApi = async () => {
  const response = await api.get("/api/addresses/all");
  return response.data;
};

export const removeAddressApi = async (id) => {
  const response = await api.delete(`/api/addresses/${id}`);
};

export const editAddressApi = async (id, data) => {
  const response = await api.put(`/api/addresses/${id}`, data);
  return response.data;
};
