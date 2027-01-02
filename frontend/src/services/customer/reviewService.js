import api from "../api";

export const createReviewApi = async (productId, data) => {
  const response = await api.post(`/api/reviews/${productId}`, data);
  return response.data;
};

export const fetchReviewsByProductApi = async (productId) => {
  const response = await api.get(`/api/reviews/${productId}/all`);
  return response.data;
};

export const fetchAverageRatingOfProductApi = async (productId) => {
  const response = await api.get(`/api/reviews/${productId}/avg-rating`);
  return response.data;
};

export const deleteReviewApi = async (reviewId) => {
  const response = await api.delete(`/api/reviews/${reviewId}`);
};
