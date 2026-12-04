import { LocalizationProvider, DatePicker } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import {
  Button,
  CircularProgress,
  TextField,
  Select,
  MenuItem,
  Snackbar,
  Alert,
} from "@mui/material";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { couponSchema } from "../../../validations/couponSchema";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { createCoupon } from "../../../store/admin/couponSlice";

const inputClass =
  "border border-gray-400 outline-0 mt-0.5 w-full text-[15px] py-3 px-4 rounded-md";

const AddCoupon = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(couponSchema),
    mode: "onBlur",
    defaultValues: {},
  });

  const [openSnack, setOpenSnack] = useState(false);
  const [snackMessage, setSnackMessage] = useState("");
  const [snackType, setSnackType] = useState("success");

  const dispatch = useDispatch();

  const onSubmit = async (data) => {
    try {
      await dispatch(createCoupon(data)).unwrap();
      setSnackType("success");
      setSnackMessage("Coupon created");
      setOpenSnack(true);
      reset();
    } catch (err) {
      setSnackType("error");
      setSnackMessage(err);
      setOpenSnack(true);
    }
  };

  return (
    <>
      <div>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 lg:p-4">
          <div className="flex gap-5">
            <div className="flex-1">
              <input
                {...register("code")}
                placeholder="Code*"
                type="text"
                id="code"
                className={`${inputClass} ${errors.code ? "border-red-500" : ""} `}
              />

              {errors.code && (
                <p className="text-red-500 text-[12px] mt-1 ml-1">
                  {errors.code.message}
                </p>
              )}
            </div>

            <div className="flex-1">
              <input
                {...register("usageLimit")}
                placeholder="Usage Limit"
                type="number"
                id="usageLimit"
                className={`${inputClass} ${errors.usageLimit ? "border-red-500" : ""} `}
              />

              {errors.usageLimit && (
                <p className="text-red-500 text-[12px] mt-1 ml-1">
                  {errors.usageLimit.message}
                </p>
              )}
            </div>
          </div>

          <div className="flex gap-5">
            <div className="flex-1">
              <input
                {...register("discount")}
                placeholder="Discount*"
                type="number"
                id="discount"
                className={`${inputClass} ${errors.discount ? "border-red-500" : ""} `}
              />

              {errors.discount && (
                <p className="text-red-500 text-[12px] mt-1 ml-1">
                  {errors.discount.message}
                </p>
              )}
            </div>

            <div className="flex-1">
              <input
                {...register("minOrderAmount")}
                placeholder="Min Order Amount*"
                type="number"
                id="minOrderAmount"
                className={`${inputClass} ${errors.minOrderAmount ? "border-red-500" : ""} `}
              />

              {errors.minOrderAmount && (
                <p className="text-red-500 text-[12px] mt-1 ml-1">
                  {errors.minOrderAmount.message}
                </p>
              )}
            </div>
          </div>

          <div className="flex gap-5">
            <div className="flex-1">
              <input
                {...register("startDate")}
                id="startDate"
                className={`${inputClass} ${
                  errors.startDate ? "border-red-500" : "border-[#BCBCBC]"
                }`}
                type="date"
              />

              {errors.startDate && (
                <p className="text-red-500 text-[12px] mt-1 ml-1">
                  {errors.startDate.message}
                </p>
              )}
            </div>

            <div className="flex-1">
              <input
                {...register("endDate")}
                id="endDate"
                className={`${inputClass} ${
                  errors.endDate ? "border-red-500" : "border-[#BCBCBC]"
                }`}
                type="date"
              />

              {errors.endDate && (
                <p className="text-red-500 text-[12px] mt-1 ml-1">
                  {errors.endDate.message}
                </p>
              )}
            </div>
          </div>

          <Button
            disabled={isSubmitting}
            type="submit"
            variant="contained"
            fullWidth
            sx={{
              textTransform: "capitalize",
              background: "#000",
              marginTop: { xs: 2, md: 5 },
              paddingY: { xs: 1, md: 1.5 },
              height: "48px",
            }}
          >
            {isSubmitting ? (
              <CircularProgress color="white" size={18} />
            ) : (
              <span className="font-medium lg:text-[14px] text-[12px]">
                Add Coupon
              </span>
            )}
          </Button>
        </form>
      </div>

      <Snackbar
        open={openSnack}
        autoHideDuration={3000}
        onClose={() => setOpenSnack(false)}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert
          onClose={() => setOpenSnack(false)}
          severity={snackType}
          sx={{ width: "100%", fontSize: "13px" }}
        >
          {snackMessage}
        </Alert>
      </Snackbar>
    </>
  );
};

export default AddCoupon;
