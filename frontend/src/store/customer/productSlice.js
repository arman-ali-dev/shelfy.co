import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  fetchBestSellerProductsApi,
  fetchFeaturedProductsApi,
  fetchProductApi,
  fetchProductDetailsApi,
  fetchProductsByCategoryApi,
  fetchSimilarProductsApi,
} from "../../services/customer/productService";
import { checkIsProductInWishlistApi } from "../../services/customer/wishlistService";

const initialState = {
  products: [],
  loading: false,

  bestSellerProducts: [],
  bestSellerLoading: false,

  featuredProducts: [],
  featuredLoading: false,

  productDetails: null,
  productLoading: false,

  similarProducts: [],
  similarProductsLoading: false,

  isProductInWishlist: false,
  isProductInWishlistLoading: false,

  productsByCategory: [],
  productByCategoryLoading: false,
};

export const checkIsProductInWishlist = createAsyncThunk(
  "products/checkIsProductInWishlist",
  async (id, { rejectWithValue }) => {
    try {
      const res = await checkIsProductInWishlistApi(id);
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

export const fetchProducts = createAsyncThunk(
  "products/fetch",
  async (_, { rejectWithValue }) => {
    try {
      const res = await fetchProductApi();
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

export const fetchBestSellerProducts = createAsyncThunk(
  "products/fetchBestSeller",
  async (_, { rejectWithValue }) => {
    try {
      const res = await fetchBestSellerProductsApi();
      console.log("best ", res);

      return res;
    } catch (err) {
      console.log(res);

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

export const fetchFeaturedProducts = createAsyncThunk(
  "products/fetchFeatured",
  async (_, { rejectWithValue }) => {
    try {
      const res = await fetchFeaturedProductsApi();

      return res;
    } catch (err) {
      console.log(res);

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

export const fetchProductDetails = createAsyncThunk(
  "products/fetchDetails",
  async (id, { rejectWithValue }) => {
    try {
      const res = await fetchProductDetailsApi(id);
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

export const fetchSimilarProducts = createAsyncThunk(
  "products/fetchSimilar",
  async (id, { rejectWithValue }) => {
    try {
      const res = await fetchSimilarProductsApi(id);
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

export const fetchProductsByCategory = createAsyncThunk(
  "products/fetchByCategory",
  async (categoryId, { rejectWithValue }) => {
    try {
      const res = await fetchProductsByCategoryApi(categoryId);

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
const productSlice = createSlice({
  name: "product",
  initialState,
  reducers: {
    setIsProductInWishlist: (state, action) => {
      state.isProductInWishlist = action.payload;
    },
    clearSimilarProducts: (state, _) => {
      state.similarProducts = [];
    },

    clearProductDetails: (state, _) => {
      state.productDetails = null;
    },
    clearIsProductInWishlist: (state, _) => {
      state.isProductInWishlist = false;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state, _) => {
        state.loading = true;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, _) => {
        state.loading = false;
      })

      .addCase(fetchBestSellerProducts.pending, (state, _) => {
        state.bestSellerLoading = true;
      })
      .addCase(fetchBestSellerProducts.fulfilled, (state, action) => {
        state.bestSellerLoading = false;
        state.bestSellerProducts = action.payload;
      })
      .addCase(fetchBestSellerProducts.rejected, (state, _) => {
        state.bestSellerLoading = false;
      })

      .addCase(fetchFeaturedProducts.pending, (state, _) => {
        state.featuredLoading = true;
      })
      .addCase(fetchFeaturedProducts.fulfilled, (state, action) => {
        state.featuredLoading = false;
        state.featuredProducts = action.payload;
      })
      .addCase(fetchFeaturedProducts.rejected, (state, _) => {
        state.featuredLoading = false;
      })

      .addCase(fetchProductDetails.pending, (state, _) => {
        state.productLoading = true;
      })
      .addCase(fetchProductDetails.fulfilled, (state, action) => {
        state.productLoading = false;
        state.productDetails = action.payload;
      })
      .addCase(fetchProductDetails.rejected, (state, _) => {
        state.productLoading = false;
      })

      .addCase(fetchSimilarProducts.pending, (state, _) => {
        state.similarProductsLoading = true;
      })
      .addCase(fetchSimilarProducts.fulfilled, (state, action) => {
        state.similarProductsLoading = false;
        state.similarProducts = action.payload;
      })
      .addCase(fetchSimilarProducts.rejected, (state, _) => {
        state.similarProductsLoading = false;
      })

      .addCase(checkIsProductInWishlist.pending, (state, action) => {
        state.isProductInWishlistLoading = true;
      })
      .addCase(checkIsProductInWishlist.fulfilled, (state, action) => {
        state.isProductInWishlistLoading = false;
        state.isProductInWishlist = action.payload;
      })
      .addCase(checkIsProductInWishlist.rejected, (state, _) => {
        state.isProductInWishlistLoading = false;
      })

      .addCase(fetchProductsByCategory.pending, (state, _) => {
        state.productByCategoryLoading = true;
      })
      .addCase(fetchProductsByCategory.fulfilled, (state, action) => {
        state.productByCategoryLoading = false;
        state.productsByCategory = action.payload;
      })
      .addCase(fetchProductsByCategory.rejected, (state, _) => {
        state.productByCategoryLoading = false;
      });
  },
});

export default productSlice.reducer;
export const {
  setIsProductInWishlist,
  clearIsProductInWishlist,
  clearProductDetails,
  clearSimilarProducts,
} = productSlice.actions;
