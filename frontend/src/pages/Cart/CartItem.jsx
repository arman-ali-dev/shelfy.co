import { CircularProgress, Divider, IconButton, Skeleton } from "@mui/material";
import RemoveIcon from "@mui/icons-material/Remove";
import AddIcon from "@mui/icons-material/Add";
import CloseIcon from "@mui/icons-material/Close";
import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import {
  removeItemFromCart,
  updateCartItem,
} from "../../store/customer/cartSlice";

const CartItem = ({ item }) => {
  const { updatedCartItemId, deletedItemId } = useSelector(
    (state) => state.cart,
  );
  const dispatch = useDispatch();

  const handleUpdateQuantity = (itemId, newQty) => {
    dispatch(
      updateCartItem({
        id: itemId,
        data: { quantity: newQty },
      }),
    );
  };

  const handleDeleteCartItem = () => {
    dispatch(removeItemFromCart(item.id));
  };

  return (
    <>
      <div className="border rounded-md relative border-gray-300">
        <div className="flex lg:p-5 p-3 gap-3">
          <div>
            <img
              className="lg:w-25 w-30 h-22.5 object-cover object-top lg:h-33.75 rounded-md"
              src={item.variant.images[0]}
              alt=""
            />
          </div>
          <div className="lg:space-y-2 space-y-1">
            <h1 className="font-semibold text-[12px] lg:text-[17px]">
              {item.productName}
            </h1>

            <p className="text-gray-600 font-medium text-[10px] lg:text-sm">
              {item.productDescription?.split(" ").slice(0, 11).join(" ")}
              {item.productDescription?.split(" ").slice(0, 11).length > 11 &&
                " ..."}
            </p>

            <p className="text-gray-500 text-[10px] lg:text-xs">
              Color: {item.variant.color}
            </p>

            <p className="text-gray-500 text-[10px] lg:text-xs">
              Size: {item.variant.size}
            </p>

            <p className="lg:text-sm text-[11px] text-gray-500 mt-1">
              <strong>Quantity: </strong> {item.quantity}
            </p>
          </div>

          <Divider />
        </div>

        <div className="lg:px-5 px-3 lg:py-2 py-1.5 flex justify-between items-center w-full border-t border-gray-300">
          <div className="flex items-center gap-2 w-21.5 lg:w-35 justify-between">
            <button
              onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
              className={
                `cursor-pointer ` +
                (updatedCartItemId === item.id || item.quantity < 2
                  ? "text-gray-400 cursor-not-allowed"
                  : "text-black")
              }
            >
              {updatedCartItemId === item.id ? (
                <CircularProgress color="black" size={12} />
              ) : (
                <RemoveIcon sx={{ fontSize: 18 }} />
              )}
            </button>

            <span className="lg:text-[16px] text-[14px]">{item.quantity}</span>

            <button
              onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
              className="cursor-pointer"
            >
              {updatedCartItemId === item.id ? (
                <CircularProgress color="black" size={12} />
              ) : (
                <AddIcon sx={{ fontSize: 18 }} />
              )}
            </button>
          </div>

          <div>
            <p className="text-gray-700 font-medium lg:text-[16px] text-[14px]">
              ₹{item.totalPrice}
            </p>
          </div>
        </div>

        <div className="absolute top-0 lg:top-2 right-1 lg:right-3">
          <IconButton
            disabled={deletedItemId === item.id}
            onClick={handleDeleteCartItem}
          >
            {deletedItemId === item.id ? (
              <CircularProgress size={12} color="black" />
            ) : (
              <CloseIcon color="black" sx={{ fontSize: 20, color: "black" }} />
            )}
          </IconButton>
        </div>
      </div>
    </>
  );
};

export function CartItemSkeleton() {
  return (
    <div className="border rounded-md border-gray-300 p-3 lg:p-5">
      <div className="flex gap-3">
        <Skeleton
          variant="rectangular"
          width={100}
          height={130}
          className="rounded-md"
        />

        <div className="flex flex-col w-full gap-2">
          <Skeleton variant="text" width="70%" height={22} />
          <Skeleton variant="text" width="90%" height={18} />
          <Skeleton variant="text" width="40%" height={16} />
          <Skeleton variant="text" width="30%" height={16} />
          <Skeleton variant="text" width="50%" height={18} className="mt-1" />
        </div>
      </div>

      <div className="flex justify-between items-center mt-3 border-gray-300 border-t  pt-3">
        <div className="flex items-center gap-3">
          <Skeleton variant="circular" width={24} height={24} />
          <Skeleton variant="text" width={25} height={22} />
          <Skeleton variant="circular" width={24} height={24} />
        </div>

        <Skeleton variant="text" width={60} height={22} />
      </div>
    </div>
  );
}

export default CartItem;
