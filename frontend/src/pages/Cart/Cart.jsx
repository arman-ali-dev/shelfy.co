import LocalOfferIcon from "@mui/icons-material/LocalOffer";
import {
  Button,
  CircularProgress,
  IconButton,
  Skeleton,
  TextField,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { Link } from "react-router-dom";
import CartItem from "./CartItem";
import PricingCard from "./PricingCard";
import EmptyCart from "./EmptyCart";
import { CartItemSkeleton } from "./CartItem";
import { PricingCardSkeleton } from "./PricingCard";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { fetchCart } from "../../store/customer/cartSlice";

const Cart = () => {
  const dispatch = useDispatch();
  const { loading, cartItems } = useSelector((state) => state.cart);

  useEffect(() => {
    dispatch(fetchCart());
  }, [dispatch]);

  return loading ? (
    <CartSkeleton />
  ) : cartItems?.length === 0 ? (
    <EmptyCart />
  ) : (
    <div className="lg:py-12 py-6 px-4 lg:px-14 min-h-screen">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="cartItemSection md:col-span-2 space-y-3">
          {cartItems?.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}
        </div>

        <div className="col-span-1 text-sm space-y-3 ">
          <div className="border border-gray-300 rounded-md px-5 py-3 space-y-5">
            <div className="flex gap-3 text-sm items-center">
              <div className="flex gap-3 text-sm items-center">
                <LocalOfferIcon sx={{ fontSize: "17px" }} />
              </div>

              <span className="text-gray-500 lg:text-[16px] text-[14px]">
                Apply Coupons
              </span>
            </div>

            {true ? (
              <div className="flex  gap-2">
                <TextField
                  fullWidth
                  label="Coupon Code"
                  placeholder="Enter your coupon code"
                  variant="outlined"
                  size="small"
                  InputProps={{
                    sx: {
                      "& .MuiInputBase-input": {
                        fontSize: { xs: "14px", md: "16px" },
                        "&::placeholder": {
                          fontSize: { xs: "14px", md: "16px" },
                          color: "#888",
                          opacity: 1,
                        },
                      },
                    },
                  }}
                  InputLabelProps={{
                    sx: { fontSize: { xs: "14px", md: "15px" } },
                  }}
                />

                <Button
                  variant="contained"
                  size="small"
                  sx={{ px: 3, fontSize: { xs: "13px", md: "16px" } }}
                  className="capitalize! bg-black!"
                >
                  {false ? (
                    <CircularProgress size={14} sx={{ color: "white" }} />
                  ) : (
                    "Apply"
                  )}
                </Button>
              </div>
            ) : (
              <div className="flex">
                <div className="p-1 pl-5 pr-3 border border-gray-300 rounded-md flex gap-2 items-center">
                  <span className="">ARMAN5911 Applied</span>
                  <IconButton size="small">
                    <CloseIcon className="text-red-600" />
                  </IconButton>
                </div>
              </div>
            )}
          </div>

          <div className="border border-gray-300 rounded-md ">
            <PricingCard />
            <div className="px-5 py-3">
              <Link to="/checkout">
                <Button
                  className="capitalize!"
                  fullWidth
                  variant="contained"
                  sx={{ py: "8px", background: "black" }}
                >
                  <span className="font-medium lg:text-[16px] text-[14px]">
                    buy now
                  </span>
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

function CouponSkeleton() {
  return (
    <div className="border border-gray-300 rounded-md px-5 py-3 space-y-5">
      <div className="flex gap-3 items-center">
        <Skeleton variant="circular" width={22} height={22} />
        <Skeleton variant="text" width={120} height={20} />
      </div>

      <div className="flex gap-2">
        <Skeleton
          variant="rectangular"
          height={40}
          className="w-full rounded-md"
        />
        <Skeleton
          variant="rectangular"
          width={70}
          height={40}
          className="rounded-md"
        />
      </div>
    </div>
  );
}

function CartSkeleton() {
  return (
    <div className="lg:py-12 py-6 px-4 lg:px-14 min-h-screen">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 space-y-3">
          {[1, 2, 3].map((i) => (
            <CartItemSkeleton key={i} />
          ))}
        </div>

        <div className="space-y-3">
          <CouponSkeleton />
          <PricingCardSkeleton />
        </div>
      </div>
    </div>
  );
}

export default Cart;
