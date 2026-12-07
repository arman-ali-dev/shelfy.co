import api from "../api";

export const createCouponApi = async (data) => {
  const response = await api.post("/api/admin/coupons", data);

  return response.data;
};

export const getAllCouponsApi = async () => {
  const response = await api.get("/api/admin/coupons/all");

  return response.data;
};

export const editCouponApi = async (id, data) => {
  const response = await api.put(`/api/admin/coupons/${id}`, data);

  return response.data;
};

export const deleteCouponApi = async (id) => {
  const response = await api.delete(`/api/admin/coupons/${id}`);
};
