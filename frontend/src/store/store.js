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
import sellerProductReducer from "./seller/productSlice";
import productReducer from "./customer/productSlice";
import sellerReducer from "./seller/sellerSlice";
import wishlistReducer from "./customer/wishlistSlice";
import cartReducer from "./customer/cartSlice";
import addressReducer from "./customer/addressSlice";
import categoryReducer from "./customer/categorySlice";
import reviewReducer from "./customer/reviewSlice";
import orderReducer from "./customer/orderSlice";
import sellerOrderReducer from "./seller/orderSlice";
import sellerTransactionReducer from "./seller/transactionSlice";

const storage = storageModule.default;

const rootReducer = combineReducers({
  auth: authReducer,
  user: userReducer,

  // customer
  product: productReducer,
  wishlist: wishlistReducer,
  cart: cartReducer,
  address: addressReducer,
  category: categoryReducer,
  review: reviewReducer,
  order: orderReducer,

  // admin
  adminCategory: adminCategoryReducer,
  adminSeller: adminSellerReducer,
  adminUser: adminUserReducer,
  adminCoupon: adminCouponReducer,

  // seller
  sellerProduct: sellerProductReducer,
  sellerOrder: sellerOrderReducer,
  sellerTransaction: sellerTransactionReducer,
  seller: sellerReducer,
});

const persistConfig = {
  key: "root",
  storage,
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
