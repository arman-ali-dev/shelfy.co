import api from "../api";

export const createCategoryApi = async (data) => {
  const response = await api.post("/api/admin/categories", data);

  return response.data;
};

export const getAllCategoriesApi = async () => {
  const response = await api.get("/api/categories/all");

  return response.data;
};

export const editCategoryApi = async (id, data) => {
  const response = await api.put(`/api/admin/categories/${id}`, data);

  return response.data;
};

export const deleteCategoryApi = async (id) => {
  await api.delete(`/api/admin/categories/${id}`);
};
