import { useDispatch } from "react-redux";
import ProductTable from "./ProductTable";
import { useEffect } from "react";
import { fetchProducts } from "../../../store/seller/productSlice";

const Products = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);
  return (
    <>
      <div>
        <h1 className="font-bold text-xl mb-5">All Products</h1>
        <ProductTable />
      </div>
    </>
  );
};

export default Products;
