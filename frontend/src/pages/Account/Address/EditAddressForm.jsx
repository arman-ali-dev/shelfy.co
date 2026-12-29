import { yupResolver } from "@hookform/resolvers/yup";
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Snackbar,
  TextField,
} from "@mui/material";
import { useForm } from "react-hook-form";
import { addressSchema } from "../../../validations/addressSchema";
import { useDispatch, useSelector } from "react-redux";
import { addAddress, editAddress } from "../../../store/customer/addressSlice";
import { useState } from "react";

const EditAddressForm = ({ address, handleClose }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(addressSchema),
    mode: "onBlur",
    defaultValues: {
      name: address.name || "",
      phoneNumber: address.phoneNumber || "",
      pinCode: address.pinCode || "",
      address: address.address || "",
      locality: address.locality || "",
      city: address.city || "",
      state: address.state || "",
    },
  });

  const dispatch = useDispatch();
  const { editLoading } = useSelector((state) => state.address);

  const [openSnack, setOpenSnack] = useState(false);
  const [snackMessage, setSnackMessage] = useState("");
  const [snackType, setSnackType] = useState("success");

  const onSubmit = async (data) => {
    try {
      await dispatch(
        editAddress({
          id: address.id,
          data,
        }),
      ).unwrap();
      setSnackType("success");
      setSnackMessage("Address added");
      setOpenSnack(true);
      handleClose();
    } catch (err) {
      setSnackType("error");
      setSnackMessage(err);
      setOpenSnack(true);
    }
  };
  return (
    <>
      <Box sx={{ width: "100%", mx: "auto" }}>
        <p className="text-xl font-bold text-center pb-5">Contact Details</p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div>
            <div>
              <input
                {...register("name")}
                type="text"
                id="name"
                placeholder="Name"
                aria-invalid={!errors.name}
                className={`${errors.name ? "border-red-500" : "border-[#B7B7B7]"} outline-0 w-full  border text-[16px] pr-4 pl-4 py-3 rounded-md`}
              />

              {errors.name && (
                <p className="text-red-500 text-[12px] mt-1 ml-1">
                  {errors.name.message}
                </p>
              )}
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex-1">
              <input
                {...register("phoneNumber")}
                type="text"
                id="phoneNumber"
                placeholder="Phone No."
                aria-invalid={!errors.phoneNumber}
                className={`${errors.phoneNumber ? "border-red-500" : "border-[#B7B7B7]"} outline-0 w-full  border text-[16px] pr-4 pl-4 py-3 rounded-md`}
              />

              {errors.phoneNumber && (
                <p className="text-red-500 text-[12px] mt-1 ml-1">
                  {errors.phoneNumber.message}
                </p>
              )}
            </div>
            <div className="flex-1">
              <input
                {...register("pinCode")}
                type="text"
                id="pinCode"
                placeholder="Pincode"
                aria-invalid={!errors.pinCode}
                className={`${errors.pinCode ? "border-red-500" : "border-[#B7B7B7]"} outline-0 w-full  border text-[16px] pr-4 pl-4 py-3 rounded-md`}
              />

              {errors.pinCode && (
                <p className="text-red-500 text-[12px] mt-1 ml-1">
                  {errors.pinCode.message}
                </p>
              )}
            </div>
          </div>

          <div>
            <div>
              <input
                {...register("address")}
                type="text"
                id="address"
                placeholder="Address"
                aria-invalid={!errors.address}
                className={`${errors.address ? "border-red-500" : "border-[#B7B7B7]"} outline-0 w-full  border text-[16px] pr-4 pl-4 py-3 rounded-md`}
              />

              {errors.address && (
                <p className="text-red-500 text-[12px] mt-1 ml-1">
                  {errors.address.message}
                </p>
              )}
            </div>
          </div>
          <div>
            <div>
              <input
                {...register("locality")}
                type="text"
                id="locality"
                placeholder="Locality"
                aria-invalid={!errors.locality}
                className={`${errors.locality ? "border-red-500" : "border-[#B7B7B7]"} outline-0 w-full  border text-[16px] pr-4 pl-4 py-3 rounded-md`}
              />

              {errors.locality && (
                <p className="text-red-500 text-[12px] mt-1 ml-1">
                  {errors.locality.message}
                </p>
              )}
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex-1">
              <input
                {...register("city")}
                type="text"
                id="city"
                placeholder="City"
                aria-invalid={!errors.city}
                className={`${errors.city ? "border-red-500" : "border-[#B7B7B7]"} outline-0 w-full  border text-[16px] pr-4 pl-4 py-3 rounded-md`}
              />

              {errors.city && (
                <p className="text-red-500 text-[12px] mt-1 ml-1">
                  {errors.city.message}
                </p>
              )}
            </div>

            <div className="flex-1">
              <input
                {...register("state")}
                type="text"
                id="state"
                placeholder="State"
                aria-invalid={!errors.state}
                className={`${errors.state ? "border-red-500" : "border-[#B7B7B7]"} outline-0 w-full  border text-[16px] pr-4 pl-4 py-3 rounded-md`}
              />

              {errors.state && (
                <p className="text-red-500 text-[12px] mt-1 ml-1">
                  {errors.state.message}
                </p>
              )}
            </div>
          </div>

          <div>
            <Button
              disabled={editLoading}
              type="submit"
              variant="contained"
              sx={{
                py: "12px",
                textTransform: "capitalize",
                background: "black",
              }}
              fullWidth
            >
              {editLoading ? (
                <CircularProgress size={20} color="white" />
              ) : (
                "save changes"
              )}
            </Button>
          </div>
        </form>
      </Box>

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

export default EditAddressForm;
