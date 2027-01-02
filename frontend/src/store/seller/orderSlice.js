import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  fetchOrdersApi,
  updateOrderStatusApi,
} from "../../services/seller/orderService";

const initialState = {
  orders: [],
  loading: false,

  updatedStatusLoading: false,
};

export const fetchOrders = createAsyncThunk(
  "orders/fetch",
  async (_, { rejectWithValue }) => {
    try {
      const res = await fetchOrdersApi();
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

export const updateOrderStatus = createAsyncThunk(
  "orders/updateStatus",
  async ({ orderId, status }, { rejectWithValue }) => {
    try {
      const res = await updateOrderStatusApi(orderId, status);
      return { orderId, status };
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

const orderSlice = createSlice({
  name: "sellerOrder",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchOrders.pending, (state, _) => {
        state.loading = true;
      })
      .addCase(fetchOrders.fulfilled, (state, action) => {
        state.loading = false;
        state.orders = action.payload;
      })
      .addCase(fetchOrders.rejected, (state, _) => {
        state.loading = false;
      })

      .addCase(updateOrderStatus.pending, (state, action) => {
        state.updatedStatusLoading = true;
      })
      .addCase(updateOrderStatus.fulfilled, (state, action) => {
        state.updatedStatusLoading = false;
        state.orders = state.orders.map((item) =>
          item.id === action.payload.orderId
            ? { ...item, status: action.payload.status }
            : item,
        );
      })
      .addCase(updateOrderStatus.rejected, (state, _) => {
        state.updatedStatusLoading = false;
      });
  },
});

export default orderSlice.reducer;
