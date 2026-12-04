import { useDispatch } from "react-redux";
import SellerTable from "./SellerTable";
import { useEffect } from "react";
import { getAllSellers } from "../../../store/admin/sellerSlice";

const Sellers = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getAllSellers());
  }, [dispatch]);
  return (
    <div>
      <h1 className="font-bold text-xl mb-5">All Sellers</h1>
      <SellerTable />
    </div>
  );
};

export default Sellers;
