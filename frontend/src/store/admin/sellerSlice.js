import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getAllSellersApi } from "../../services/admin/sellerService";

const initialState = {
  sellers: [],
  loading: false,
};

export const getAllSellers = createAsyncThunk(
  "sellers/getAll",
  async (_, { rejectWithValue }) => {
    try {
      const res = await getAllSellersApi();

      return res;
    } catch (err) {
      let message = "Unexpected error occurred";

      if (err.response) {
        const status = err.response.status;
        const serverMsg = err.response.data?.message;

        if (status >= 500) {
          message = "Server error, please try later";
        } else {
          message = serverMsg || "Something went wrong";
        }
      } else if (err.request) {
        message = "Cannot reach server. Check your internet or try later";
      }

      return rejectWithValue(message);
    }
  },
);

const sellerSlice = createSlice({
  name: "adminSeller",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getAllSellers.pending, (state, _) => {
        state.loading = true;
      })
      .addCase(getAllSellers.fulfilled, (state, action) => {
        state.sellers = action.payload;
        state.loading = false;
      })
      .addCase(getAllSellers.rejected, (state, _) => {
        state.loading = false;
      });
  },
});

export default sellerSlice.reducer;
