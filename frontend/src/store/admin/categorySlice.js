import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  createCategoryApi,
  deleteCategoryApi,
  editCategoryApi,
  getAllCategoriesApi,
} from "../../services/admin/categoryServcie";

const initialState = {
  categories: [],
  loading: false,

  deleteCategoryId: null,
};

export const createCategory = createAsyncThunk(
  "categories/create",
  async (credentials, { rejectWithValue }) => {
    try {
      const res = await createCategoryApi(credentials);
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

export const getAllCategories = createAsyncThunk(
  "categories/getAll",
  async (_, { rejectWithValue }) => {
    try {
      const res = await getAllCategoriesApi();
      console.log(res);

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

export const editCategory = createAsyncThunk(
  "categories/edit",
  async ({ data, id }, { rejectWithValue }) => {
    try {
      const res = await editCategoryApi(id, data);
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

export const deleteCategory = createAsyncThunk(
  "categories/delete",
  async (id, { rejectWithValue }) => {
    try {
      const res = await deleteCategoryApi(id);
      return id;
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
  name: "adminCategory",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(createCategory.fulfilled, (state, action) => {
        state.categories = [action.payload, ...state.categories];
      })

      .addCase(getAllCategories.pending, (state, _) => {
        state.loading = true;
      })
      .addCase(getAllCategories.fulfilled, (state, action) => {
        state.categories = action.payload;
        state.loading = false;
      })
      .addCase(getAllCategories.rejected, (state, _) => {
        state.loading = false;
      })

      .addCase(editCategory.fulfilled, (state, action) => {
        state.categories = state.categories.map((item) =>
          item.id == action.payload.id ? action.payload : item,
        );
      })

      .addCase(deleteCategory.pending, (state, action) => {
        state.deleteCategoryId = action.meta.arg;
      })
      .addCase(deleteCategory.fulfilled, (state, action) => {
        state.categories = state.categories.filter(
          (item) => item.id != action.payload,
        );
        state.deleteCategoryId = null;
      })
      .addCase(deleteCategory.rejected, (state, _) => {
        state.deleteCategoryId = null;
      });
  },
});

export default categorySlice.reducer;
