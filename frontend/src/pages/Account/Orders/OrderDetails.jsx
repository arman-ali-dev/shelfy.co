import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Divider,
  Skeleton,
  Snackbar,
} from "@mui/material";
import OrderStepper from "./OrderStepper";
import PaymentsIcon from "@mui/icons-material/Payments";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import {
  cancelOrder,
  clearOrderDetails,
  fetchOrderDetails,
} from "../../../store/customer/orderSlice";

const OrderDetails = () => {
  const { orderId, orderItemId } = useParams();
  const dispatch = useDispatch();

  useEffect(() => {
    if (orderId && orderItemId) {
      dispatch(
        fetchOrderDetails({
          orderId,
          orderItemId,
        }),
      );
    }

    return () => dispatch(clearOrderDetails());
  }, [dispatch, orderId, orderItemId]);

  const { orderDetails, cancelLoading } = useSelector((state) => state.order);

  // cancel order

  const [openSnack, setOpenSnack] = useState(false);
  const [snackMessage, setSnackMessage] = useState("");
  const [snackType, setSnackType] = useState("");

  const handleCancel = async () => {
    try {
      await dispatch(cancelOrder(orderId)).unwrap();
      setSnackType("success");
      setSnackMessage("Order cancelled");
      setOpenSnack(true);
    } catch (err) {
      console.log(err);

      setSnackType("error");
      setSnackMessage(err);
      setOpenSnack(true);
    }
  };

  return (
    <>
      <Box>
        <section className="flex flex-col gap-5 justify-center items-center">
          <img
            className="w-25 rounded-md"
            src={orderDetails?.orderItems[0].productImage}
            alt=""
          />
          <div className="text-sm space-y-1 text-center">
            <h1 className="font-bold">{orderDetails?.businessName}</h1>
            <p>{orderDetails?.orderItems[0].productDescription}</p>
            <p>
              <strong>Size: </strong>
              XL
            </p>
          </div>
          <div>
            <Button
              variant="contained"
              sx={{ color: "#fff", background: "#000", px: 4 }}
            >
              <span className="font-medium capitalize"> Write Review</span>
            </Button>
          </div>
        </section>
      </Box>

      <section className="border mt-4 p-5 border-gray-300 rounded-md">
        <OrderStepper orderStatus={orderDetails?.status} />
      </section>

      <section className="pt-5">
        <div className="border border-gray-300 p-5">
          <h1 className="font-bold pb-3">Delivery Address</h1>
          <div className="text-sm space-y-2">
            <div className="flex gap-5 font-medium">
              <p>{orderDetails?.addressResponse.name}</p>
              <Divider flexItem orientation="vertical" />
              <p>+91 {orderDetails?.addressResponse.phoneNumber}</p>
            </div>

            <p>
              {orderDetails?.addressResponse?.address},{" "}
              {orderDetails?.addressResponse.locality},{" "}
              {orderDetails?.addressResponse.city},{" "}
              {orderDetails?.addressResponse.state} -{" "}
              {orderDetails?.addressResponse.pinCode}
            </p>
          </div>
        </div>

        <div className="border space-y-4 border-gray-300 mt-5">
          <div className="flex justify-between text-sm pt-5 px-5">
            <div className="space-y-1">
              <p className="font-bold">Total Item Price</p>
              <p>
                You Saved{" "}
                <span className="text-green-500 font-medium text-xs">
                  ₹12.00
                </span>{" "}
                on this item
              </p>
            </div>

            <p className="font-medium">
              ₹{orderDetails?.orderItems[0].totalAmount}
            </p>
          </div>

          <div className="px-5">
            <div className="bg-green-50 px-5 py-2 text-xs font-medium flex items-center gap-3 text-green-700">
              <PaymentsIcon sx={{ fontSize: "18px" }} />
              <p>Paid via Stripe</p>
            </div>
          </div>

          <Divider />
          <div className="px-5 py-5">
            <p className="text-xs">
              <strong>Sold By: </strong> {orderDetails?.businessName}
            </p>
          </div>

          <div className="p-10">
            <Button
              onClick={handleCancel}
              disabled={cancelLoading || orderDetails?.status === "CANCELLED"}
              color="error"
              sx={{ py: "0.7rem", textTransform: "capitalize" }}
              variant={false ? "contained" : "outlined"}
              fullWidth
            >
              {cancelLoading ? (
                <div className="flex items-center gap-2">
                  <CircularProgress color="red" size={14} />
                  Canceling...
                </div>
              ) : orderDetails?.status === "CANCELLED" ? (
                "Order Cancelled"
              ) : (
                "Cancel Order"
              )}
            </Button>
          </div>
        </div>
      </section>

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

export default OrderDetails;
