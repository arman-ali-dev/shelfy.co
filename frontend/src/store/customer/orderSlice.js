import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  cancelOrderApi,
  createOrderApi,
  fetchOrderDetailsApi,
  fetchOrdersApi,
} from "../../services/customer/orderService";

const initialState = {
  orders: [],
  loading: false,

  checkoutLoading: false,

  orderDetails: null,
  orderDetailsLoading: false,

  cancelLoading: false,
};

export const createOrder = createAsyncThunk(
  "order/create",
  async (addressId, { rejectWithValue }) => {
    try {
      const res = await createOrderApi(addressId);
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

export const fetchOrders = createAsyncThunk(
  "order/fetch",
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

export const fetchOrderDetails = createAsyncThunk(
  "order/fetchDetails",
  async ({ orderId, orderItemId }, { rejectWithValue }) => {
    try {
      const res = await fetchOrderDetailsApi(orderId, orderItemId);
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

export const cancelOrder = createAsyncThunk(
  "order/cancel",
  async (orderId, { rejectWithValue }) => {
    try {
      const res = await cancelOrderApi(orderId);
      return orderId;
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
  name: "order",
  initialState,
  reducers: {
    clearOrderDetails: (state, _) => {
      state.orderDetailsLoading = false;
      state.orderDetails = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(createOrder.pending, (state, _) => {
        state.checkoutLoading = true;
      })
      .addCase(createOrder.fulfilled, (state, _) => {
        state.checkoutLoading = false;
      })
      .addCase(createOrder.rejected, (state, _) => {
        state.checkoutLoading = false;
      })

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

      .addCase(fetchOrderDetails.pending, (state, _) => {
        state.orderDetailsLoading = true;
      })
      .addCase(fetchOrderDetails.fulfilled, (state, action) => {
        state.orderDetailsLoading = false;
        state.orderDetails = action.payload;
      })
      .addCase(fetchOrderDetails.rejected, (state, _) => {
        state.orderDetailsLoading = false;
      })

      .addCase(cancelOrder.pending, (state, _) => {
        state.cancelLoading = true;
      })
      .addCase(cancelOrder.fulfilled, (state, action) => {
        state.cancelLoading = false;
        state.orders = state.orders.map((item) =>
          item.id === action.payload
            ? {
                ...item,
                status: "CANCELLED",
              }
            : item,
        );
        state.orderDetails = {
          ...state.orderDetails,
          status: "CANCELLED",
        };
      })
      .addCase(cancelOrder.rejected, (state, _) => {
        state.cancelLoading = false;
      });
  },
});

export const { clearOrderDetails } = orderSlice.actions;
export default orderSlice.reducer;
