import api from "../api";

export const createReviewApi = async (productId, data) => {
  const response = await api.post(`/api/reviews/${productId}`, data);
  return response.data;
};

export const fetchReviewsByProductApi = async (productId) => {
  const response = await api.get(`/api/reviews/${productId}/all`);
  console.log("reviews: ", response.data);

  return response.data;
};
