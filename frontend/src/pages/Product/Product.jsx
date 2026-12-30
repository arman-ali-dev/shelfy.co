import {
  Box,
  CircularProgress,
  Divider,
  FormControl,
  IconButton,
  InputLabel,
  MenuItem,
  Pagination,
  Select,
} from "@mui/material";
import FilterAltIcon from "@mui/icons-material/FilterAlt";
import FilterSidebar from "./FilterSidebar";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { fetchProductsByCategory } from "../../store/customer/productSlice";
import ProductCard from "../Home/Product/ProductCard";

const Product = () => {
  const { categoryId } = useParams();
  const dispatch = useDispatch();
  const { productsByCategory } = useSelector((state) => state.product);

  useEffect(() => {
    if (categoryId) {
      dispatch(fetchProductsByCategory(categoryId));
    }
  }, [categoryId, dispatch]);
  return (
    <div className="-z-10 pt-10 lg:px-14 px-4">
      {false ? (
        <CenterLoader />
      ) : false ? (
        <NoResults query={query} />
      ) : (
        <div className="lg:flex gap-6">
          <section className="w-[22%]">
            <FilterSidebar />
          </section>

          <div className="w-full flex-1  space-y-5">
            <div className="flex justify-between items-center lg:px-9 h-10">
              <div className="relative w-[50%]">
                <IconButton className="lg:hidden">
                  <FilterAltIcon />
                </IconButton>
              </div>
              <FormControl sx={{ width: "220px" }}>
                <InputLabel id="sort-label" sx={{ fontSize: 14 }}>
                  Sort
                </InputLabel>

                <Select labelId="sort-label" label="Sort" sx={{ fontSize: 14 }}>
                  <MenuItem value="price_low" sx={{ fontSize: 14 }}>
                    Price: Low to High
                  </MenuItem>

                  <MenuItem value="price_high" sx={{ fontSize: 14 }}>
                    Price: High to Low
                  </MenuItem>
                </Select>
              </FormControl>
            </div>

            <Divider />

            <section className="products_section grid md:grid-cols-3 grid-cols-2 gap-y-5 pt-7 lg:pb-7 lg:px-5 justify-center gap-5">
              {productsByCategory?.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </section>

            <div className="flex justify-center mb-8">
              <Pagination variant="outlined" shape="rounded" color="primary" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const CenterLoader = () => {
  return (
    <div className="w-full h-[90vh] flex justify-center items-center">
      <CircularProgress color="black" size={45} />
    </div>
  );
};

const NoResults = ({ query }) => {
  return (
    <div className="w-full h-[90vh] flex flex-col justify-center items-center text-center">
      <img
        src="https://cdn-icons-png.flaticon.com/512/7486/7486801.png"
        className="w-24 opacity-70 mb-3"
        alt="no results"
      />

      <h2 className="text-lg font-semibold text-gray-700">
        No Products Found "{query}"
      </h2>
      <p className="text-gray-500 text-sm mt-1">
        Try searching with a different keyword or filter.
      </p>
    </div>
  );
};

export default Product;
