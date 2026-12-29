import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  addItemToCartApi,
  fetchCartApi,
  removeItemFromCartApi,
  updateCartItemApi,
} from "../../services/customer/cartService";

const initialState = {
  cartItems: [],
  subTotalPrice: 0,
  totalPrice: 0,
  discount: 0.0,
  loading: false,

  addLoading: false,

  updatedCartItemId: null,

  deletedItemId: null,
};

export const addItemToCart = createAsyncThunk(
  "carts/add",
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const res = await addItemToCartApi(id, data);

      console.log(res);

      return res;
    } catch (err) {
      console.log(err);

      let message = "Unexpected error occurred";

      if (err.response) {
        console.log(err);

        const status = err.response.status;
        const serverMsg = err.response.data?.message;

        console.log("Server message: " + serverMsg);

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

export const fetchCart = createAsyncThunk(
  "carts/fetch",
  async (_, { rejectWithValue }) => {
    try {
      const res = await fetchCartApi();

      return res;
    } catch (err) {
      console.log(err);

      let message = "Unexpected error occurred";

      if (err.response) {
        console.log(err);

        const status = err.response.status;
        const serverMsg = err.response.data?.message;

        console.log("Server message: " + serverMsg);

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

export const removeItemFromCart = createAsyncThunk(
  "carts/remove",
  async (id, { rejectWithValue }) => {
    try {
      const res = await removeItemFromCartApi(id);
      return id;
    } catch (err) {
      let message = "Unexpected error occurred";

      if (err.response) {
        console.log(err);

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

export const updateCartItem = createAsyncThunk(
  "carts/update",
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const res = await updateCartItemApi(id, data);

      return res;
    } catch (err) {
      console.log(err);

      let message = "Unexpected error occurred";

      if (err.response) {
        console.log(err);

        const status = err.response.status;
        const serverMsg = err.response.data?.message;

        console.log("Server message: " + serverMsg);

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

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    recalculateCart: (state) => {
      calculateTotals(state);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(addItemToCart.pending, (state, _) => {
        state.addLoading = true;
      })
      .addCase(addItemToCart.fulfilled, (state, action) => {
        state.addLoading = false;
        state.cartItems.unshift(action.payload);
        calculateTotals(state);
      })
      .addCase(addItemToCart.rejected, (state, _) => {
        state.addLoading = false;
      })

      .addCase(fetchCart.pending, (state, _) => {
        state.loading = true;
      })
      .addCase(fetchCart.fulfilled, (state, action) => {
        state.loading = false;
        state.cartItems = action.payload.cartItems;
        state.totalPrice = action.payload.totalPrice;
        state.subTotalPrice = action.payload.subTotalPrice;
        state.discount = action.payload.discount;
      })
      .addCase(fetchCart.rejected, (state, _) => {
        state.loading = false;
      })

      .addCase(updateCartItem.pending, (state, action) => {
        state.updatedCartItemId = action.meta.arg;
      })
      .addCase(updateCartItem.fulfilled, (state, action) => {
        state.updatedCartItemId = null;

        const index = state.cartItems.findIndex(
          (item) => item.id === action.payload.id,
        );

        if (index !== -1) {
          state.cartItems[index] = action.payload;
          calculateTotals(state);
        }
      })
      .addCase(updateCartItem.rejected, (state, _) => {
        state.updatedCartItemId = null;
      })

      .addCase(removeItemFromCart.pending, (state, action) => {
        state.deletedItemId = action.meta.arg;
      })
      .addCase(removeItemFromCart.fulfilled, (state, action) => {
        state.deletedItemId = null;
        state.cartItems = state.cartItems.filter(
          (item) => item.id != action.payload,
        );

        calculateTotals(state);
      })
      .addCase(removeItemFromCart.rejected, (state, _) => {
        state.deletedItemId = null;
      });
  },
});

const calculateTotals = (state) => {
  let subTotal = 0;
  let total = 0;

  state.cartItems.forEach((item) => {
    subTotal += item.variant.sellingPrice * item.quantity;
    total += item.variant.mrpPrice * item.quantity;
  });

  state.subTotalPrice = subTotal;
  state.totalPrice = total;
  state.discount = total > 0 ? ((total - subTotal) * 100) / total : 0;
};

export default cartSlice.reducer;
