import { Route, Routes, useLocation } from "react-router-dom";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Navbar from "./components/Navbar";
import Home from "./pages/Home/Home";
import ProductDetails from "./pages/ProductDetails/ProductDetails";
import Account from "./pages/Account/Account";
import Register from "./pages/Auth/Register";
import Login from "./pages/Auth/Login";
import Wishlist from "./pages/Wishlist/Wishlist";
import NotFound from "./pages/404/NotFound";
import Cart from "./pages/Cart/Cart";
import Checkout from "./pages/Checkout/Checkout";
import OrderSuccess from "./pages/Checkout/OrderSuccess";
import Review from "./pages/Review/Review";
import SellerDashboard from "./pages/Seller/SellerDashboard";
import AdminDashboard from "./pages/Admin/AdminDashboard";
import BecomeSeller from "./pages/Seller/BecomeSeller/BecomeSeller";
import Product from "./pages/Product/Product";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProfile } from "./store/userSlice";
import ProtectedRoute from "./components/ProtectedRoute";
import SellerProtectedRoute from "./components/SellerProtectedRoute";
import AdminProtectedRoute from "./components/AdminProtectedRoute";
import { fetchCart } from "./store/customer/cartSlice";

const App = () => {
  const dispatch = useDispatch();
  const { isAuthenticated } = useSelector((state) => state.auth);

  useEffect(() => {
    if (isAuthenticated) {
      dispatch(fetchProfile());
      dispatch(fetchCart());
    }
  }, [isAuthenticated, dispatch]);

  const location = useLocation();

  const hideHeaderPaths = [
    "/login",
    "/register",
    "/become-seller",
    "/order-placed",
    "/admin/login",
  ];
  const hideFooterPaths = [
    "/login",
    "/register",
    "/become-seller",
    "/order-placed",
  ];

  const isNotFound =
    ![
      "/",
      "/product-details",
      "/register",
      "/login",
      "/wishlist",
      "/cart",
      "/checkout",
      "/order-placed",
    ].includes(location.pathname) &&
    !location.pathname.startsWith("/product-details") &&
    !location.pathname.startsWith("/account") &&
    !location.pathname.startsWith("/seller") &&
    !location.pathname.startsWith("/admin") &&
    !location.pathname.startsWith("/products") &&
    !location.pathname.startsWith("/reviews");

  const hideHeader = hideHeaderPaths.includes(location.pathname);

  const hideFooter =
    hideFooterPaths.includes(location.pathname) ||
    location.pathname.startsWith("/account") ||
    location.pathname.startsWith("/seller") ||
    location.pathname.startsWith("/admin");

  return (
    <>
      {!hideHeader && !isNotFound && (
        <>
          <Header />
          <Navbar />
        </>
      )}

      <Routes>
        <Route
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
          path="/"
        />
        <Route
          path="/products/:categoryId"
          element={
            <ProtectedRoute>
              <Product />
            </ProtectedRoute>
          }
        />
        <Route
          element={
            <ProtectedRoute>
              <ProductDetails />
            </ProtectedRoute>
          }
          path="/product-details/:productId"
        />
        <Route
          element={
            <ProtectedRoute>
              <Account />
            </ProtectedRoute>
          }
          path="/account/*"
        />
        <Route element={<Register />} path="/register" />
        <Route element={<Login />} path="/login" />
        <Route
          element={
            <ProtectedRoute>
              <Wishlist />
            </ProtectedRoute>
          }
          path="/wishlist"
        />
        <Route
          element={
            <ProtectedRoute>
              <Cart />
            </ProtectedRoute>
          }
          path="/cart"
        />
        <Route
          element={
            <ProtectedRoute>
              <Checkout />
            </ProtectedRoute>
          }
          path="/checkout"
        />
        <Route
          element={
            <ProtectedRoute>
              <OrderSuccess />
            </ProtectedRoute>
          }
          path="/order-placed"
        />
        <Route
          element={
            <ProtectedRoute>
              <Review />
            </ProtectedRoute>
          }
          path="/reviews/:id"
        />
        <Route
          element={
            <ProtectedRoute>
              <BecomeSeller />
            </ProtectedRoute>
          }
          path="/become-a-seller"
        />
        <Route
          element={
            <ProtectedRoute>
              <SellerProtectedRoute>
                <SellerDashboard />
              </SellerProtectedRoute>
            </ProtectedRoute>
          }
          path="/seller/*"
        />
        <Route
          element={
            <ProtectedRoute>
              <AdminProtectedRoute>
                <AdminDashboard />
              </AdminProtectedRoute>
            </ProtectedRoute>
          }
          path="/admin/*"
        />
        <Route element={<NotFound />} path="*" />
      </Routes>

      {!hideFooter && !isNotFound && <Footer />}
    </>
  );
};

export default App;
