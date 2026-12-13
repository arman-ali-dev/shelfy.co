import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  addItemToWishlistApi,
  checkIsProductInWishlistApi,
  fetchWishlistItemsApi,
  removeItemFromWishlistApi,
} from "../../services/customer/wishlistService";
import { setIsProductInWishlist } from "./productSlice";

const initialState = {
  wishlistItems: [],
  loading: false,

  addItemId: null,
  removeItemId: null,
};

export const addItemToWishlist = createAsyncThunk(
  "wishlist/add",
  async (id, { rejectWithValue, dispatch }) => {
    try {
      const res = await addItemToWishlistApi(id);
      dispatch(setIsProductInWishlist(true));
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

export const removeItemFromWishlist = createAsyncThunk(
  "wishlist/remove",
  async (id, { rejectWithValue, dispatch }) => {
    try {
      const res = await removeItemFromWishlistApi(id);
      dispatch(setIsProductInWishlist(false));
      return id;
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

export const fetchWishlistItems = createAsyncThunk(
  "wishlist/fetch",
  async (_, { rejectWithValue }) => {
    console.log("flgkj");

    try {
      const res = await fetchWishlistItemsApi();
      console.log(res);

      return res;
    } catch (err) {
      console.error(err);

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

const wishlistSlice = createSlice({
  name: "wishlist",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(addItemToWishlist.pending, (state, action) => {
        state.addItemId = action.meta.arg.id;
      })
      .addCase(addItemToWishlist.fulfilled, (state, action) => {
        state.addItemId = null;
        state.wishlistItems = [action.payload, ...state.wishlistItems];
      })
      .addCase(addItemToWishlist.rejected, (state, _) => {
        state.addItemId = null;
      })

      .addCase(removeItemFromWishlist.pending, (state, action) => {
        state.removeItemId = action.meta.arg.id;
      })
      .addCase(removeItemFromWishlist.fulfilled, (state, action) => {
        state.removeItemId = null;
        state.wishlistItems = state.wishlistItems.filter(
          (item) => item.product.id != action.payload,
        );
      })
      .addCase(removeItemFromWishlist.rejected, (state, _) => {
        state.removeItemId = null;
      })

      .addCase(fetchWishlistItems.pending, (state, action) => {
        state.loading = true;
      })
      .addCase(fetchWishlistItems.fulfilled, (state, action) => {
        state.loading = false;
        state.wishlistItems = action.payload;
      })
      .addCase(fetchWishlistItems.rejected, (state, _) => {
        state.loading = false;
      });
  },
});

export default wishlistSlice.reducer;
