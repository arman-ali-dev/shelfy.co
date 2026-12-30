import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  createReviewApi,
  fetchReviewsByProductApi,
} from "../../services/customer/reviewService";

const initialState = {
  reviews: [],
  loading: false,
};

export const createReview = createAsyncThunk(
  "reviews/create",
  async ({ productId, data }, { rejectWithValue }) => {
    try {
      const res = await createReviewApi(productId, data);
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

export const fetchReviewsByProduct = createAsyncThunk(
  "reviews/fetchByProduct",
  async (productId, { rejectWithValue }) => {
    try {
      const res = await fetchReviewsByProductApi(productId);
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
const reviewSlice = createSlice({
  name: "review",
  initialState,
  reducers: {
    clearReviews: (state, action) => {
      state.reviews = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(createReview.fulfilled, (state, action) => {
        state.reviews.unshift(action.payload);
      })

      .addCase(fetchReviewsByProduct.pending, (state, action) => {
        state.loading = true;
      })
      .addCase(fetchReviewsByProduct.fulfilled, (state, action) => {
        state.loading = false;
        state.reviews = action.payload;
      })
      .addCase(fetchReviewsByProduct.rejected, (state, action) => {
        state.loading = false;
      });
  },
});

export default reviewSlice.reducer;
export const { clearReviews } = reviewSlice.actions;
