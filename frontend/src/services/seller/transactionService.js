import api from "../api";

export const fetchTransactionsApi = async () => {
  const response = await api.get("/api/seller/transactions/all");
  return response.data;
};

export const fetchTotalEarningApi = async () => {
  const response = await api.get("/api/seller/transactions/total-earning");
  return response.data;
};
