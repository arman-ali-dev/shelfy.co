import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

const SellerProtectedRoute = ({ children }) => {
  const { profile } = useSelector((state) => state.user);

  if (profile?.role !== "SELLER") {
    return <Navigate to="/not-found" replace />;
  }

  return children;
};

export default SellerProtectedRoute;
