import React, { useEffect } from "react";
import CategoryTable from "./CategoryTable";
import { useDispatch } from "react-redux";
import { getAllCategories } from "../../../store/admin/categorySlice";

const Category = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getAllCategories());
  }, [dispatch]);
  return (
    <div>
      <h1 className="font-bold text-xl mb-5">All Categories</h1>
      <CategoryTable />
    </div>
  );
};

export default Category;
