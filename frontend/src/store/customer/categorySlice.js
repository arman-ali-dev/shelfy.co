import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchSubCategoriesApi } from "../../services/customer/categoryService";

const initialState = {
  subCategories: [],
  subCategoryLoading: false,
};

export const fetchSubCategories = createAsyncThunk(
  "category/fetch",
  async (categoryId, { rejectWithValue }) => {
    try {
      const res = await fetchSubCategoriesApi(categoryId);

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

const categorySlice = createSlice({
  name: "category",
  initialState,
  reducers: {
    clearSubCategories: (state) => {
      state.subCategories = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSubCategories.pending, (state, _) => {
        state.subCategoryLoading = true;
      })
      .addCase(fetchSubCategories.fulfilled, (state, action) => {
        state.subCategoryLoading = false;
        state.subCategories = action.payload;
      })
      .addCase(fetchSubCategories.rejected, (state, _) => {
        state.subCategoryLoading = false;
      });
  },
});

export const { clearSubCategories } = categorySlice.actions;
export default categorySlice.reducer;
