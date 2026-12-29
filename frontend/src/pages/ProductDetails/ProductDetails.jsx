import { useEffect, useState } from "react";
import StarIcon from "@mui/icons-material/Star";
import { yellow } from "@mui/material/colors";
import {
  Alert,
  Button,
  CircularProgress,
  Divider,
  Skeleton,
  Snackbar,
} from "@mui/material";
import RemoveIcon from "@mui/icons-material/Remove";
import AddIcon from "@mui/icons-material/Add";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import shoppingImage from "../../assets/shopping.png";
import vanImage from "../../assets/van.png";
import returnImage from "../../assets/return.png";
import Details from "./Details";
import Features from "./Features";
import Reviews from "./Reviews";
import SimilarProduct from "./SimilarProducts";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import FavoriteIcon from "@mui/icons-material/Favorite";
import {
  checkIsProductInWishlist,
  clearIsProductInWishlist,
  clearProductDetails,
  clearSimilarProducts,
  fetchProductDetails,
  fetchSimilarProducts,
} from "../../store/customer/productSlice";
import ProductDetailsSkeleton from "./ProductDetailsSkeleton";
import {
  addItemToWishlist,
  removeItemFromWishlist,
} from "../../store/customer/wishlistSlice";
import { addItemToCart } from "../../store/customer/cartSlice";

const ProductDetails = () => {
  const { productId } = useParams();
  const {
    productDetails,
    productLoading,
    isProductInWishlist,
    isProductInWishlistLoading,
  } = useSelector((state) => state.product);

  // fetch product details
  const dispatch = useDispatch();

  useEffect(() => {
    if (productId) {
      dispatch(fetchProductDetails(productId));
      dispatch(fetchSimilarProducts(productId));
      dispatch(checkIsProductInWishlist(productId));
    }

    () => {
      dispatch(clearProductDetails());
      dispatch(clearIsProductInWishlist());
      dispatch(clearSimilarProducts());
    };
  }, [productId, dispatch]);

  const [currentVariantIndex, setCurrentVariantIndex] = useState(0);
  const [activeImage, setActiveImage] = useState(0);

  const currentVariant = productDetails?.variants[currentVariantIndex];

  const handleChangeVariant = (idx) => {
    setActiveImage(0);
    setCurrentVariantIndex(idx);
  };

  const handleChangeActiveImage = (value) => {
    setActiveImage(value);
  };

  const [activeTab, setActiveTab] = useState("details");

  const handleChangeActiveTab = (tab) => {
    setActiveTab(tab);
  };

  const [quantity, setQuantity] = useState(1);

  // wishlist

  const { addItemId, removeItemId } = useSelector((state) => state.wishlist);

  const handleAddItemToWishlist = () => {
    dispatch(addItemToWishlist(productId));
  };

  const handleRemoveItemFromWishlist = () => {
    dispatch(removeItemFromWishlist(productId));
  };

  // add to cart

  const [openSnack, setOpenSnack] = useState(false);
  const [snackMessage, setSnackMessage] = useState("");
  const [snackType, setSnackType] = useState("success");

  const { addLoading } = useSelector((state) => state.cart);

  const handleAddToCart = async () => {
    if (quantity <= 0 || !productId || !currentVariant) {
      return;
    }

    try {
      await dispatch(
        addItemToCart({
          id: productId,
          data: {
            variantId: currentVariant.id,
            quantity,
          },
        }),
      ).unwrap();

      setSnackType("success");
      setSnackMessage("Item added to cart");
      setOpenSnack(true);
    } catch (err) {
      setSnackType("error");
      setSnackMessage(err);
      setOpenSnack(true);
    }
  };

  return (
    <>
      <div className="px-4 lg:px-14 lg:pt-10 pt-5">
        {productLoading ? (
          <ProductDetailsSkeleton />
        ) : (
          <div className="grid  grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-10">
            <section className="flex flex-col md:flex-row gap-5">
              <div className="w-full md:w-[15%] flex md:flex-col gap-3">
                {currentVariant?.images.map((elem, index) => (
                  <img
                    onClick={() => handleChangeActiveImage(index)}
                    className="md:w-22.5 w-[25%] h-17.5 lg:h-27.5 object-cover object-top cursor-pointer rounded-md"
                    src={elem}
                    alt=""
                  />
                ))}
              </div>
              <div className="w-full  md:w-[85%]">
                <img
                  className="w-full lg:h-150 h-92.5 object-center object-cover  rounded-md"
                  src={currentVariant?.images[activeImage]}
                  alt=""
                />
              </div>
            </section>

            <section>
              <h1 className="font-bold md:text-lg text-md ">
                {productDetails?.name}
              </h1>

              <p className="text-gray-500 lg:text-[14px] md:text-[14px] text-[12px]">
                {productDetails?.description?.length > 150
                  ? productDetails?.description.slice(0, 150) + "..."
                  : productDetails?.description}
              </p>

              <div className="flex justify-between items-center py-2 rounded-sm border border-gray-300 w-37.5 lg:w-45 px-3 mt-3 lg:mt-5">
                <div className="flex gap-1 items-center">
                  <span className="lg:text-[16px] text-[13px]">4</span>
                  <StarIcon
                    sx={{
                      color: yellow[800],
                      fontSize: { xs: "14px", md: "17px" },
                      marginTop: "-2px",
                    }}
                  />
                </div>

                <Divider orientation="vertical" flexItem />
                <span className="lg:text-[16px] text-[13px]">234 Ratings</span>
              </div>

              <div>
                <div className="price flex items-center gap-3 lg:mt-5 mt-3 text-[14px] md:text-md lg:text-xl">
                  <span className="font-sans text-gray-800">
                    ₹ {currentVariant?.sellingPrice}
                  </span>
                  <span className="line-through text-gray-400">
                    ₹ {currentVariant?.mrpPrice}
                  </span>
                  <span className=" font-semibold">
                    {Math.floor(currentVariant?.discount)}%
                  </span>
                </div>

                <p className="lg:text-sm md:text-[14px] text-[12px]">
                  Inclusive of all taxes. Free Shipping above ₹1500.
                </p>
              </div>

              <div class="mt-4">
                <p class="lg:text-[15px] text-[13px] font-medium">
                  Color:  {currentVariant?.color}
                </p>

                <ul class="mt-2 flex gap-2">
                  {productDetails?.variants?.map((elem, idx) => (
                    <li
                      key={idx}
                      onClick={() => handleChangeVariant(idx)}
                      style={{ background: elem?.color?.toLowerCase() }}
                      class={`lg:w-8 w-6 ${
                        elem?.color?.toLowerCase() == "white" &&
                        "border-gray-300 border"
                      }  cursor-pointer  lg:h-8 h-6  ${
                        currentVariant?.color == elem?.color && "activeColor"
                      } rounded-full inline-block`}
                    ></li>
                  ))}
                </ul>
              </div>

              <div class="mt-7">
                <p class="lg:text-[15px] text-[13px] font-medium">Size:</p>

                <ul class="flex flex-wrap mt-2 gap-2">
                  {productDetails?.variants?.map((elem, idx) => (
                    <li key={idx}>
                      <Button
                        onClick={() => {
                          handleChangeVariant(idx);
                        }}
                        variant="outlined"
                        sx={{
                          color:
                            elem?.size == currentVariant?.size
                              ? "white"
                              : "black",
                          background:
                            elem?.size == currentVariant?.size && "black",
                          borderColor: "#000",
                        }}
                        className={`border rounded-md lg:px-7 px-4 py-2 `}
                      >
                        <span className="font-medium lg:text-[14px] text-[12px]">
                          {elem?.size}
                        </span>
                      </Button>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:mt-4 mt-3 space-y-2">
                <h1 className="font-medium lg:text-[16px] text-[14px]">
                  Quantity
                </h1>

                <div className="flex gap-4">
                  <div className="flex lg:py-2 py-1 px-3 border-gray-300 border rounded-sm items-center gap-2 min-w-30 lg:min-w-35 justify-between">
                    <button
                      onClick={() => setQuantity(quantity - 1)}
                      disabled={quantity === 1}
                      className={`${
                        quantity === 1
                          ? "cursor-not-allowed opacity-50"
                          : "cursor-pointer opacity-100"
                      }`}
                    >
                      <RemoveIcon sx={{ color: "black", fontSize: 16 }} />
                    </button>
                    <span className="lg:text-[16px] text-[13px]">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      disabled={false}
                      className={`${
                        false
                          ? "cursor-not-allowed opacity-50"
                          : "cursor-pointer opacity-100"
                      }`}
                    >
                      <AddIcon sx={{ color: "black", fontSize: 16 }} />
                    </button>
                  </div>

                  <Button
                    onClick={
                      isProductInWishlist
                        ? handleRemoveItemFromWishlist
                        : handleAddItemToWishlist
                    }
                    disabled={
                      isProductInWishlistLoading ||
                      productId === addItemId ||
                      productId === removeItemId
                    }
                    variant="outlined"
                    className="border-gray-300! text-black! capitalize!"
                    sx={{
                      py: { xs: "8px", md: "10px" },
                      px: 2,
                    }}
                  >
                    {productId === addItemId || productId === removeItemId ? (
                      <CircularProgress size={13} color="black" />
                    ) : isProductInWishlist ? (
                      <FavoriteIcon
                        sx={{ fontSize: { xs: "17px", lg: "19px" } }}
                      />
                    ) : (
                      <FavoriteBorderIcon
                        sx={{ fontSize: { xs: "17px", lg: "19px" } }}
                      />
                    )}
                  </Button>
                </div>
              </div>

              <div className="lg:mt-5 mt-3 flex  gap-2 lg:gap-5">
                <Button
                  fullWidth
                  className="border-black! border! text-white! bg-black! capitalize!"
                  variant="contained"
                  sx={{
                    py: { xs: "8px", md: "10px" },
                    px: 2,
                  }}
                >
                  <span className="font-medium lg:text-[16px] text-[13px]">
                    Buy Now
                  </span>
                </Button>

                <Button
                  onClick={handleAddToCart}
                  fullWidth
                  className="border-gray-300! text-black! capitalize!"
                  variant="outlined"
                  sx={{
                    py: { xs: "8px", md: "10px" },
                    px: 2,
                  }}
                  disabled={addLoading}
                >
                  {addLoading ? (
                    <CircularProgress color="white" size={15} />
                  ) : (
                    <span className="font-medium lg:text-[16px] text-[13px]">
                      Add To Cart
                    </span>
                  )}
                </Button>
              </div>

              <div class="flex mt-4 lg:gap-3 gap-2">
                <div class="bg-black w-55 lg:rounded-xl rounded-md text-center px-2 lg:px-4 py-4">
                  <div class=" mx-auto w-12.5 h-12.5 flex justify-center items-center rounded-full">
                    <img class="lg:w-7 w-6" src={vanImage} alt="" />
                  </div>

                  <h3 class="text-white lg:text-[14px] text-[12px] font-medium mt-1">
                    Free Fast Ship
                  </h3>
                  <p class="text-white lg:text-[12px] text-[10px] font-medium">
                    All World Orders
                  </p>
                </div>

                <div class="bg-black w-55 lg:rounded-xl rounded-md text-center px-2 lg:px-4 py-4">
                  <div class="mx-auto w-12.5 h-12.5 flex justify-center items-center rounded-full">
                    <img class="lg:w-7 w-7" src={shoppingImage} alt="" />
                  </div>

                  <h3 class="text-white lg:text-[14px] text-[12px] font-medium mt-1">
                    Safe Card Pay
                  </h3>
                  <p class="text-white lg:text-[12px] text-[10px] font-medium">
                    Secure Cash Flow
                  </p>
                </div>

                <div class="bg-black w-55 lg:rounded-xl rounded-md text-center px-2 lg:px-4 py-4">
                  <div class=" mx-auto w-12.5 h-12.5 flex justify-center items-center rounded-full">
                    <img class="lg:w-7 w-7" src={returnImage} alt="" />
                  </div>

                  <h3 class="text-white lg:text-[14px] text-[12px] font-medium mt-1">
                    Easy Free Return
                  </h3>
                  <p class="text-white lg:text-[12px] text-[10px] font-medium">
                    30 Days Back
                  </p>
                </div>
              </div>
            </section>
          </div>
        )}

        {productLoading ? (
          <div className="mt-10">
            <div className="flex justify-between bg-gray-100 backdrop-blur px-2 py-2 rounded-sm">
              <Skeleton
                variant="rectangular"
                className="rounded-sm"
                sx={{ width: { xs: 80, md: 150 }, height: 32 }}
              />
            </div>

            <div className="mt-6 bg-white rounded-md p-4 border border-gray-200 w-full">
              <div className="mt-4 space-y-3">
                <Skeleton variant="text" sx={{ width: "85%", height: 22 }} />
                <Skeleton variant="text" sx={{ width: "95%", height: 20 }} />
                <Skeleton variant="text" sx={{ width: "75%", height: 20 }} />
                <Skeleton variant="text" sx={{ width: "90%", height: 20 }} />
              </div>
            </div>
          </div>
        ) : (
          <>
            <div class="bg-black backdrop-blur mt-10 px-2 flex justify-between  py-2 rounded-sm">
              <span
                onClick={() => handleChangeActiveTab("details")}
                class={`
              ${activeTab == "details" && "bg-[#FFFFFF] text-black!"}
              lg:px-20 px-8 inline-block  cursor-pointer  rounded-sm py-1.5 text-white  lg:text-[14px] text-[12px] font-medium `}
              >
                Details
              </span>
              <span
                onClick={() => handleChangeActiveTab("features")}
                class={`
              ${activeTab == "features" && "bg-[#FFFFFF] text-black!"}
              lg:px-20 px-8 inline-block  cursor-pointer  rounded-sm py-1.5 text-white  lg:text-[14px] text-[12px] font-medium `}
              >
                Features
              </span>
              <span
                onClick={() => handleChangeActiveTab("reviews")}
                class={`
              ${activeTab == "reviews" && "bg-[#FFFFFF] text-black!"}
              lg:px-20 px-8 inline-block  cursor-pointer  rounded-sm py-1.5 text-white  lg:text-[14px] text-[12px] font-medium `}
              >
                Reviews
              </span>
            </div>

            {activeTab == "details" ? (
              <Details
                specifications={currentVariant?.specifications}
                description={productDetails?.description}
              />
            ) : activeTab == "features" ? (
              <Features keyFeatures={currentVariant?.keyFeatures} />
            ) : (
              <Reviews productId={productId} />
            )}
          </>
        )}

        <div className="lg:my-20 my-16">
          <h1 className="lg:text-2xl md:text-[24px] text-[20px] font-bold">
            Similar Products
          </h1>
          <div className="lg:pt-5 pt-3">
            <SimilarProduct />
          </div>
        </div>
      </div>

      <Snackbar
        open={openSnack}
        autoHideDuration={3000}
        onClose={() => setOpenSnack(false)}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert severity={snackType} sx={{ width: "100%", fontSize: "13px" }}>
          {snackMessage}
        </Alert>
      </Snackbar>
    </>
  );
};

export default ProductDetails;
