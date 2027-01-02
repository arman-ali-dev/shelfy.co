import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  createReviewApi,
  deleteReviewApi,
  fetchAverageRatingOfProductApi,
  fetchReviewsByProductApi,
} from "../../services/customer/reviewService";

const initialState = {
  reviews: [],
  loading: false,

  averageRating: 0.0,

  deletedId: null,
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

export const fetchAverageRatingOfProduct = createAsyncThunk(
  "reviews/fetchAverageRatingOfProduct",
  async (productId, { rejectWithValue }) => {
    try {
      const res = await fetchAverageRatingOfProductApi(productId);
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

export const deleteReview = createAsyncThunk(
  "reviews/delete",
  async (reviewId, { rejectWithValue }) => {
    try {
      const res = await deleteReviewApi(reviewId);
      return reviewId;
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
    clearReviews: (state, _) => {
      state.reviews = [];
      state.averageRating = 0.0;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(createReview.fulfilled, (state, action) => {
        state.reviews.unshift(action.payload);
      })

      .addCase(fetchReviewsByProduct.pending, (state, _) => {
        state.loading = true;
      })
      .addCase(fetchReviewsByProduct.fulfilled, (state, action) => {
        state.loading = false;
        state.reviews = action.payload;
      })
      .addCase(fetchReviewsByProduct.rejected, (state, _) => {
        state.loading = false;
      })

      .addCase(fetchAverageRatingOfProduct.pending, (state, _) => {
        state.loading = true;
      })
      .addCase(fetchAverageRatingOfProduct.fulfilled, (state, action) => {
        state.loading = false;
        state.averageRating = action.payload;
      })
      .addCase(fetchAverageRatingOfProduct.rejected, (state, _) => {
        state.loading = false;
      })

      .addCase(deleteReview.pending, (state, action) => {
        state.deletedId = action.meta.arg;
      })
      .addCase(deleteReview.fulfilled, (state, action) => {
        state.deletedId = null;
        state.reviews = state.reviews.filter(
          (item) => item.id !== action.payload,
        );
      })
      .addCase(deleteReview.rejected, (state, _) => {
        state.deletedId = null;
      });
  },
});

export default reviewSlice.reducer;
export const { clearReviews } = reviewSlice.actions;
