import { useDispatch } from "react-redux";
import CouponTable from "./CouponTable";
import { useEffect } from "react";
import { getAllCategories } from "../../../store/admin/categorySlice";
import { getAllCoupons } from "../../../store/admin/couponSlice";

const CouponCodes = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getAllCoupons());
  }, [dispatch]);
  return (
    <div>
      <h1 className="font-bold text-xl mb-5">All Coupons Codes</h1>
      <CouponTable />
    </div>
  );
};

export default CouponCodes;
