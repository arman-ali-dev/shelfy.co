import { LocalizationProvider, DatePicker } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import CancelOutlinedIcon from "@mui/icons-material/CancelOutlined";

import {
  Button,
  CircularProgress,
  IconButton,
  TextField,
  Select,
  MenuItem,
  Box,
} from "@mui/material";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { couponSchema } from "../../../validations/couponSchema";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { editCoupon } from "../../../store/admin/couponSlice";

const inputClass =
  "border border-gray-400 outline-0 mt-0.5 w-full text-[15px] py-3 px-4 rounded-md";

const EditCouponForm = ({ handleClose, coupon }) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(couponSchema),
    mode: "onBlur",
    defaultValues: {
      code: coupon.code || "",
      discount: coupon.discount || 0,
      minOrderAmount: coupon.minOrderAmount || 0,
      startDate: coupon.startDate?.slice(0, 10) || null,
      endDate: coupon.endDate?.slice(0, 10) || null,
      usageLimit: coupon.usageLimit || 0,
    },
  });

  const dispatch = useDispatch();

  const onSubmit = async (data) => {
    try {
      await dispatch(editCoupon({ id: coupon.id, data })).unwrap();
      setSnackType("success");
      setSnackMessage("Changes saved");
      setOpenSnack(true);
      handleClose(true);
    } catch (err) {
      setSnackType("error");
      setSnackMessage(err);
      setOpenSnack(true);
    }
  };

  return (
    <>
      <Box
        sx={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 900,
          bgcolor: "background.paper",
          boxShadow: 24,
          p: 4,
          borderRadius: 5,
        }}
      >
        <div className="flex justify-between items-start mb-4">
          <h2 className="text-[22px] font-medium">Edit Coupon</h2>
          <IconButton onClick={handleClose}>
            <CancelOutlinedIcon />
          </IconButton>
        </div>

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
                Save Changes
              </span>
            )}
          </Button>
        </form>
      </Box>
    </>
  );
};

export default EditCouponForm;
