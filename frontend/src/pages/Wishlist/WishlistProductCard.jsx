import React from "react";
import { CircularProgress, IconButton, Skeleton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { useNavigate } from "react-router-dom";
import { removeItemFromWishlist } from "../../store/customer/wishlistSlice";
import { useDispatch, useSelector } from "react-redux";

const WishlistProductCard = ({ item }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { removeItemId } = useSelector((state) => state.wishlist);

  const handleRemoveItemFromWishlist = (e) => {
    e.stopPropagation();
    dispatch(removeItemFromWishlist(item.product.id));
  };

  return (
    <div
      onClick={() => navigate(`/product-details/${item.product.id}`)}
      className="relative cursor-pointer"
    >
      <div className="w-full">
        <img
          src={item?.product.variants[0].images[0]}
          className="object-cover lg:h-62.5 h-45 rounded-md object-center w-full"
          alt="Aeropostale T-Shirt"
        />
      </div>

      <div className="space-y-1 lg:pt-3 pt-1.5">
        <p className="lg:text-[16px] text-[13px]">
          {" "}
          {item.product.name.split(" ").slice(0, 4).join(" ")}
          {item.product.name.split(" ").length > 4 && " ..."}
        </p>
        <div className="price flex lg:text-[16px] text-[14px] items-center gap-3">
          <span
            className="font-sans text-gray-800 font-medium
          "
          >
            ₹ {item.product.variants[0].sellingPrice}
          </span>
          <span className="thin-line-through text-gray-400">
            ₹ {item.product.variants[0].mrpPrice}
          </span>
          <span className=" font-semibold">
            {Math.floor(item.product.variants[0].discount)}%
          </span>
        </div>
      </div>

      <div className="absolute top-2 right-2">
        <IconButton
          disabled={removeItemId === item?.product.id}
          onClick={handleRemoveItemFromWishlist}
          className="z-99999"
        >
          {removeItemId === item.product.id ? (
            <CircularProgress size={13} />
          ) : (
            <CloseIcon sx={{ fontSize: "1.3rem", color: "white  " }} />
          )}
        </IconButton>
      </div>
    </div>
  );
};

export const WishlistProductCardSkeleton = () => {
  return (
    <div className="relative">
      <Skeleton
        variant="rectangular"
        className="w-full rounded-md"
        sx={{
          height: { xs: 180, lg: 250 },
        }}
      />

      <div className="space-y-1 lg:pt-3 pt-1.5">
        <Skeleton variant="text" width="80%" height={20} />

        <div className="flex items-center gap-3">
          <Skeleton variant="text" width={50} height={20} />
          <Skeleton variant="text" width={40} height={20} />
          <Skeleton variant="text" width={30} height={20} />
        </div>
      </div>

      <div className="absolute top-2 right-2">
        <Skeleton variant="circular" width={32} height={32} />
      </div>
    </div>
  );
};

export default WishlistProductCard;
