import { useEffect, useRef, useState } from "react";

import SearchIcon from "@mui/icons-material/Search";

import heartIcon from "../assets/love.png";
import userIcon from "../assets/user (2).png";
import bagIcon from "../assets/shopping-bag.png";
import { Link, useNavigate } from "react-router-dom";
import { Box, Tooltip } from "@mui/material";
import {
  clearSubCategories,
  fetchSubCategories,
} from "../store/customer/categorySlice";
import { useDispatch, useSelector } from "react-redux";

const Navbar = () => {
  const navigate = useNavigate();
  const [isSticky, setIsSticky] = useState(false);

  const { profile } = useSelector((state) => state.user);
  const { cartItems } = useSelector((state) => state.cart);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsSticky(true);
      } else {
        setIsSticky(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // categories
  const dispatch = useDispatch();
  const { subCategoryLoading, subCategories } = useSelector(
    (state) => state.category,
  );
  const closeTimeoutRef = useRef(null);
  const [activeCategory, setActiveCategory] = useState(null);

  const handleCategoryMouseEnter = (categoryName) => {
    clearTimeout(closeTimeoutRef.current);
    console.log(categoryName);
    setActiveCategory(categoryName);
    dispatch(
      fetchSubCategories(
        categoryName === "Men" ? 1 : categoryName == "Women" ? 2 : 3,
      ),
    );
  };

  const handleCategoryMouseLeave = () => {
    closeTimeoutRef.current = setTimeout(() => {
      setActiveCategory(null);
      dispatch(clearSubCategories());
    }, 200);
  };

  const columns = [];
  for (let i = 0; i < subCategories.length; i += 6) {
    columns.push(subCategories.slice(i, i + 6));
  }

  return (
    <>
      <div className="relative">
        <Box
          className={`w-full border-b border-[#bbb6b6] bg-white shadow-sm transition-all duration-300 ease-in-out ${
            isSticky
              ? "fixed top-0 left-0 z-50 translate-y-0 opacity-100"
              : "relative  opacity-100"
          }`}
        >
          <div className="lg:h-17.5 md:h-15 h-12.5 flex items-center justify-between px-4 sm:px-6 lg:px-12">
            <Link
              to="/"
              className="logo lg:hidden  cursor-pointer text-md md:text-xl font-bold"
            >
              Shelfy.Co
            </Link>

            <div className="flex items-center gap-10">
              <Link
                to="/"
                className="logo hidden lg:block  cursor-pointer text-md md:text-[23px] font-bold"
              >
                Shelfy.Co
              </Link>

              <div className="hidden md:block w-62.5 md:w-100 relative">
                <input
                  className="border border-[#ccc] outline-none text-[14px] py-2.5 px-6 rounded-full w-full"
                  type="text"
                  placeholder="Search product..."
                />
                <SearchIcon
                  className="absolute top-1/2 -translate-y-1/2 right-4 text-[#808080]"
                  sx={{ fontSize: 20 }}
                />
              </div>
            </div>

            <div className="lg:flex hidden lg:items-center items-end gap-6 sm:gap-5">
              {true ? (
                <div className="flex gap-10">
                  <ul className="hidden lg:flex items-center gap-8 text-md font-medium text-gray-800">
                    {["Men", "Women", "Electronics"].map((c) => (
                      <li
                        key={c}
                        className="cursor-pointer hover:text-var(--black-color) transition-all duration-300 hover:border-var(--black-color) border-b-2 mt-1 text-[15px]! border-transparent"
                        onMouseEnter={() => handleCategoryMouseEnter(c)}
                        onMouseLeave={handleCategoryMouseLeave}
                      >
                        {c}
                      </li>
                    ))}

                    <Link
                      to={
                        profile?.role === "SELLER"
                          ? "/seller"
                          : profile?.role == "ADMIN"
                            ? "/admin/categories"
                            : "/become-a-seller"
                      }
                      className="bg-black hover:bg-white border transition-all duration-100   hover:text-black px-6 py-3 text-[14px] font-medium rounded-xl text-white"
                    >
                      {profile?.role == "SELLER"
                        ? "Seller Dashboard"
                        : profile?.role == "ADMIN"
                          ? "Admin Dashboard"
                          : "Become a Seller"}
                    </Link>
                  </ul>

                  <ul className="lg:flex hidden gap-4 items-center">
                    <li>
                      <Tooltip
                        className="cursor-pointer"
                        onClick={() => navigate("/wishlist")}
                        title="Wishlist"
                        arrow
                      >
                        <p>
                          <img className="w-5.25" src={heartIcon} alt="" />
                        </p>
                      </Tooltip>
                    </li>
                    <li>
                      <Tooltip
                        className="cursor-pointer"
                        onClick={() => navigate("/account")}
                        title="Profile"
                        arrow
                      >
                        <p>
                          <img className="w-4.25" src={userIcon} alt="" />
                        </p>
                      </Tooltip>
                    </li>
                    <li className="relative">
                      <Tooltip
                        className="cursor-pointer"
                        onClick={() => navigate("/cart")}
                        title="Cart"
                        arrow
                      >
                        <p>
                          <img className="w-5" src={bagIcon} alt="" />
                          <span className="bg-black -top-1 -right-2 h-4 flex justify-center text-[10px] font-medium text-white items-center w-4 rounded-full absolute">
                            {cartItems?.length}
                          </span>
                        </p>
                      </Tooltip>
                    </li>
                  </ul>
                </div>
              ) : (
                <Link
                  to="/login"
                  className="bg-black  hover:bg-white border transition-all duration-100 hover:text-black   px-6 py-1.5 text-[14px] font-medium rounded-full text-white"
                >
                  Login
                </Link>
              )}
            </div>
          </div>
        </Box>

        {activeCategory && (
          <Box
            onMouseEnter={() => clearTimeout(closeTimeoutRef.current)}
            onMouseLeave={handleCategoryMouseLeave}
            sx={{ zIndex: 20 }}
            className="absolute top-full left-4 right-4 lg:left-12 lg:right-12 bg-white rounded-b-md shadow-[0_8px_24px_rgba(40,44,63,0.16)] overflow-hidden"
          >
            <h3 className="text-[22px] font-bold text-black px-7 pt-6">
              All {activeCategory}
            </h3>

            {subCategoryLoading ? (
              <p className="px-7 py-5 text-sm text-gray-500">Loading...</p>
            ) : columns.length === 0 ? (
              <p className="px-7 py-5 text-sm text-gray-500">
                No subcategories found
              </p>
            ) : (
              <div className="flex">
                {columns.map((col, index) => (
                  <ul key={index} className="flex-1 px-7 py-5 space-y-2.5">
                    {col.map((c) => (
                      <li
                        key={c.id}
                        className="text-sm text-[#535766] cursor-pointer hover:text-black hover:font-semibold"
                      >
                        {c.name}
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
            )}
          </Box>
        )}
      </div>

      {isSticky && <div className="h-17" />}
    </>
  );
};

export default Navbar;
