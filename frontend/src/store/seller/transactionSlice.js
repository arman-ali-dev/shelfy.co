import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  fetchTotalEarningApi,
  fetchTransactionsApi,
} from "../../services/seller/transactionService";

const initialState = {
  transactions: [],
  loading: false,

  totalEarning: 0,
  lastPayment: 0,
  totalEarningLoading: false,
};

export const fetchTransactions = createAsyncThunk(
  "transaction/fetch",
  async (_, { rejectWithValue }) => {
    try {
      const res = await fetchTransactionsApi();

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

export const fetchTotalEarning = createAsyncThunk(
  "transaction/fetchTotalEarning",
  async (_, { rejectWithValue }) => {
    try {
      const res = await fetchTotalEarningApi();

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
const transactionSlice = createSlice({
  name: "sellerTransaction",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTransactions.pending, (state, _) => {
        state.loading = true;
      })
      .addCase(fetchTransactions.fulfilled, (state, action) => {
        state.loading = false;
        state.transactions = action.payload;
      })
      .addCase(fetchTransactions.rejected, (state, _) => {
        state.loading = false;
      })

      .addCase(fetchTotalEarning.pending, (state, _) => {
        state.totalEarningLoading = true;
      })
      .addCase(fetchTotalEarning.fulfilled, (state, action) => {
        state.totalEarningLoading = false;
        state.totalEarning = action.payload.totalEarning;
        state.lastPayment = action.payload.lastPayment;
      })
      .addCase(fetchTotalEarning.rejected, (state, _) => {
        state.totalEarningLoading = false;
      });
  },
});

export default transactionSlice.reducer;
