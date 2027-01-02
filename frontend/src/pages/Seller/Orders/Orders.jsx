import { useDispatch } from "react-redux";
import OrderTable from "./OrderTable";
import { useEffect } from "react";
import { fetchOrders } from "../../../store/seller/orderSlice";

const Orders = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchOrders());
  }, [dispatch]);

  return (
    <>
      <div>
        <h1 className="font-bold text-xl mb-5">All Orders</h1>
        <OrderTable />
      </div>
    </>
  );
};

export default Orders;
