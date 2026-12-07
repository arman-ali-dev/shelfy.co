import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  createCouponApi,
  deleteCouponApi,
  editCouponApi,
  getAllCouponsApi,
} from "../../services/admin/couponSlervice";

const initialState = {
  coupons: [],
  loading: false,

  deleteCouponId: null,
};

export const createCoupon = createAsyncThunk(
  "coupons/create",
  async (credentials, { rejectWithValue }) => {
    try {
      const res = await createCouponApi(credentials);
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

export const getAllCoupons = createAsyncThunk(
  "coupons/getAll",
  async (_, { rejectWithValue }) => {
    try {
      const res = await getAllCouponsApi();

      console.log("res: ", res);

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

export const editCoupon = createAsyncThunk(
  "coupons/edit",
  async ({ data, id }, { rejectWithValue }) => {
    try {
      const res = await editCouponApi(id, data);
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

export const deleteCoupon = createAsyncThunk(
  "coupons/delete",
  async (id, { rejectWithValue }) => {
    try {
      const res = await deleteCouponApi(id);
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

const couponSlice = createSlice({
  name: "adminCoupon",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(createCoupon.fulfilled, (state, action) => {
        state.coupons = [action.payload, ...state.coupons];
      })

      .addCase(getAllCoupons.pending, (state, _) => {
        state.loading = true;
      })
      .addCase(getAllCoupons.fulfilled, (state, action) => {
        state.coupons = action.payload;
        state.loading = false;
      })
      .addCase(getAllCoupons.rejected, (state, _) => {
        state.loading = false;
      })

      .addCase(editCoupon.fulfilled, (state, action) => {
        state.coupons = state.coupons.map((item) =>
          item.id == action.payload.id ? action.payload : item,
        );
      })

      .addCase(deleteCoupon.pending, (state, action) => {
        state.deleteCouponId = action.meta.arg;
      })
      .addCase(deleteCoupon.fulfilled, (state, action) => {
        state.coupons = state.coupons.filter(
          (item) => item.id != action.payload,
        );
        state.deleteCouponId = null;
      })
      .addCase(deleteCoupon.rejected, (state, _) => {
        state.deleteCouponId = null;
      });
  },
});

export default couponSlice.reducer;
