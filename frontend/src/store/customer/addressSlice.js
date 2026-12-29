import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  addAddressApi,
  fetchAddressesApi,
  removeAddressApi,
} from "../../services/customer/addressService";

const initialState = {
  addresses: [],
  loading: false,

  addLoading: false,

  deletedId: null,
};

export const addAddress = createAsyncThunk(
  "address/add",
  async (data, { rejectWithValue }) => {
    try {
      const res = await addAddressApi(data);
      return res;
    } catch (err) {
      let message = "Unexpected error occurred";

      if (err.response) {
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

export const fetchAddresses = createAsyncThunk(
  "address/fetch",
  async (_, { rejectWithValue }) => {
    try {
      const res = await fetchAddressesApi();
      return res;
    } catch (err) {
      let message = "Unexpected error occurred";

      if (err.response) {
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

export const removeAddress = createAsyncThunk(
  "address/remove",
  async (id, { rejectWithValue }) => {
    try {
      const res = await removeAddressApi(id);
      return id;
    } catch (err) {
      let message = "Unexpected error occurred";

      if (err.response) {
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

const addressSlice = createSlice({
  name: "address",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(addAddress.pending, (state, action) => {
        state.addLoading = action.meta.arg.id;
      })
      .addCase(addAddress.fulfilled, (state, action) => {
        state.addLoading = null;
        state.addresses.unshift(action.payload);
      })
      .addCase(addAddress.rejected, (state, _) => {
        state.addLoading = null;
      })

      .addCase(fetchAddresses.pending, (state, action) => {
        state.loading = true;
      })
      .addCase(fetchAddresses.fulfilled, (state, action) => {
        state.loading = false;
        state.addresses = action.payload;
      })
      .addCase(fetchAddresses.rejected, (state, _) => {
        state.loading = false;
      })

      .addCase(removeAddress.pending, (state, action) => {
        state.deletedId = action.meta.arg;
      })
      .addCase(removeAddress.fulfilled, (state, action) => {
        state.deletedId = null;
        state.addresses = state.addresses.filter(
          (item) => item.id !== action.payload,
        );
      })
      .addCase(removeAddress.rejected, (state, _) => {
        state.deletedId = null;
      });
  },
});

export default addressSlice.reducer;
