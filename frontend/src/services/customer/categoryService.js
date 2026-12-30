import api from "../api";

export const fetchSubCategoriesApi = async (categoryId) => {
  const response = await api.get(`/api/categories/sub/${categoryId}`);
  console.log("sub categories: ", response.data);

  return response.data;
};
