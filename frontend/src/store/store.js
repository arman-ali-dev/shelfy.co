import { configureStore, combineReducers } from "@reduxjs/toolkit";
import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from "redux-persist";
import storageModule from "redux-persist/lib/storage";
import authReducer from "./authSlice";
import adminCategoryReducer from "./admin/categorySlice";
import adminSellerReducer from "./admin/sellerSlice";
import adminUserReducer from "./admin/userSlice";
import adminCouponReducer from "./admin/couponSlice";
import userReducer from "./userSlice";

const storage = storageModule.default;

const rootReducer = combineReducers({
  auth: authReducer,
  user: userReducer,

  // admin
  adminCategory: adminCategoryReducer,
  adminSeller: adminSellerReducer,
  adminUser: adminUserReducer,
  adminCoupon: adminCouponReducer,
});

const persistConfig = {
  key: "root",
  storage,
  whitelist: ["auth"],
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store);
