import api from "../api";

export const createCouponApi = async (data) => {
  const response = await api.post("/api/admin/coupons", data);

  return response.data;
};

export const getAllCouponsApi = async (data) => {
  const response = await api.get("/api/admin/coupons/all");

  return response.data;
};

export const editCouponsApi = async (id, data) => {
  const response = await api.put(`/api/admin/coupons/${id}`, data);

  return response.data;
};
