import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { fetchProfile, updateProfile } from "../../../store/seller/sellerSlice";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { sellerSchema } from "../../../validations/sellerSchema";
import { Alert, Button, CircularProgress, Snackbar } from "@mui/material";

const Profile = () => {
  const { profile } = useSelector((state) => state.seller);
  console.log("profile: ", profile);

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchProfile());
  }, [dispatch]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(sellerSchema),
    mode: "onBlur",
    defaultValues: {
      fullName: profile?.fullName || "",
      email: profile?.email || "",
      phoneNumber: profile?.phoneNumber || "",

      businessName: profile?.businessName || "",
      businessEmail: profile?.businessEmail || "",
      businessMobileNumber: profile?.businessMobileNumber || "",
      businessAddress: profile?.businessAddress || "",
      businessLogo: profile?.businessLogo || "",
      banner: profile?.banner || "",

      accountNumber: profile?.accountNumber || "",
      accountHolderName: profile?.accountHolderName || "",
      ifscCode: profile?.ifscCode || "",
      gstin: profile?.gstin || "",

      pickupAddressName: profile?.pickupAddressName || "",
      pickupPhoneNumber: profile?.pickupPhoneNumber || "",
      pickupPinCode: profile?.pickupPinCode || "",
      pickupAddress: profile?.pickupAddress || "",
      pickupLocality: profile?.pickupLocality || "",
      pickupCity: profile?.pickupCity || "",
      pickupState: profile?.pickupState || "",
    },
  });

  useEffect(() => {
    if (profile) {
      reset({
        fullName: profile?.fullName || "",
        email: profile?.email || "",
        phoneNumber: profile?.phoneNumber || "",

        businessName: profile?.businessName || "",
        businessEmail: profile?.businessEmail || "",
        businessMobileNumber: profile?.businessMobileNumber || "",
        businessAddress: profile?.businessAddress || "",
        businessLogo: profile?.businessLogo || "",
        banner: profile?.banner || "",

        accountNumber: profile?.accountNumber || "",
        accountHolderName: profile?.accountHolderName || "",
        ifscCode: profile?.ifscCode || "",
        gstin: profile?.gstin || "",

        pickupAddressName: profile?.pickupAddressName || "",
        pickupPhoneNumber: profile?.pickupPhoneNumber || "",
        pickupPinCode: profile?.pickupPinCode || "",
        pickupAddress: profile?.pickupAddress || "",
        pickupLocality: profile?.pickupLocality || "",
        pickupCity: profile?.pickupCity || "",
        pickupState: profile?.pickupState || "",
      });
    }
  }, [profile, reset]);

  const [openSnack, setOpenSnack] = useState(false);
  const [snackMessage, setSnackMessage] = useState("");
  const [snackType, setSnackType] = useState("success");

  const onSubmit = async (data) => {
    try {
      await dispatch(updateProfile(data)).unwrap();
      setSnackType("success");
      setSnackMessage("Changes saved");
      setOpenSnack(true);
    } catch (err) {
      setSnackType("error");
      setSnackMessage(err);
      setOpenSnack(true);
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div class="border-gray-300 border lg:rounded-2xl rounded-md px-6 pt-5 pb-6">
          <h3 class="lg:text-[17px] text-[16px] text-[#353535] font-medium">
            Personal Information
          </h3>

          <div class="mt-5 space-y-4" onSubmit={handleSubmit(onSubmit)}>
            <div className="flex gap-5">
              <div className="flex-1">
                <label class="lg:text-[15px] text-[13px] font-medium">
                  Name
                </label>
                <input
                  {...register("fullName")}
                  defaultValue={profile?.fullName}
                  class={`${errors.fullName ? "border-red-500" : "border-[#B7B7B7]"} w-full mt-0.5 lg:text-[14px] text-[13px] bg-[#F5F5F5] px-4 py-2.5 rounded-md border-0 outline-none`}
                  type="text"
                />
                {errors.fullName && (
                  <p className="text-red-500 text-[12px] mt-1 ml-1">
                    {errors.fullName.message}
                  </p>
                )}
              </div>

              <div className="flex-1">
                <label class="lg:text-[15px] text-[13px]  font-medium">
                  Email
                </label>
                <input
                  {...register("email")}
                  defaultValue={profile?.email}
                  class={`${errors.email ? "border-red-500" : "border-[#B7B7B7]"} w-full mt-0.5 lg:text-[14px] text-[13px] bg-[#F5F5F5] px-4 py-2.5 rounded-md border-0 outline-none`}
                  type="text"
                />
                {errors.email && (
                  <p className="text-red-500 text-[12px] mt-1 ml-1">
                    {errors.email.message}
                  </p>
                )}
              </div>
            </div>

            <div className="flex gap-5">
              <div className="flex-1">
                <label class="lg:text-[15px] text-[13px] font-medium">
                  Phone Number
                </label>
                <input
                  {...register("phoneNumber")}
                  defaultValue={profile?.phoneNumber}
                  class={`${errors.phoneNumber ? "border-red-500" : "border-[#B7B7B7]"} w-full mt-0.5 lg:text-[14px] text-[13px] bg-[#F5F5F5] px-4 py-2.5 rounded-md border-0 outline-none`}
                  type="text"
                />
                {errors.phoneNumber && (
                  <p className="text-red-500 text-[12px] mt-1 ml-1">
                    {errors.phoneNumber.message}
                  </p>
                )}
              </div>

              <div className="flex-1">
                <label class="lg:text-[15px] text-[13px]  font-medium">
                  GSTIN
                </label>
                <input
                  {...register("gstin")}
                  defaultValue={profile?.gstin}
                  class={`${errors.gstin ? "border-red-500" : "border-[#B7B7B7]"} w-full mt-0.5 lg:text-[14px] text-[13px] bg-[#F5F5F5] px-4 py-2.5 rounded-md border-0 outline-none`}
                  type="text"
                />
                {errors.gstin && (
                  <p className="text-red-500 text-[12px] mt-1 ml-1">
                    {errors.gstin.message}
                  </p>
                )}
              </div>
            </div>

            <div className="flex gap-2 items-start mt-5">
              <CheckCircleIcon color="success" sx={{ fontSize: 18 }} />
              <p className="text-[14px] font-medium text-green-600">Verified</p>
            </div>
          </div>
        </div>

        <div class="border-gray-300 mt-4 border lg:rounded-2xl rounded-md px-6 pt-5 pb-6">
          <h3 class="lg:text-[17px] text-[16px] text-[#353535] font-medium">
            Business Information
          </h3>

          <div class="mt-5 space-y-4">
            <div className="flex gap-5">
              <div className="flex-1">
                <label class="lg:text-[15px] text-[13px] font-medium">
                  Business Name
                </label>
                <input
                  {...register("businessName")}
                  defaultValue={profile?.businessName}
                  class={`${errors.businessName ? "border-red-500" : "border-[#B7B7B7]"} w-full mt-0.5 lg:text-[14px] text-[13px] bg-[#F5F5F5] px-4 py-2.5 rounded-md border-0 outline-none`}
                  type="text"
                />
                {errors.businessName && (
                  <p className="text-red-500 text-[12px] mt-1 ml-1">
                    {errors.businessName.message}
                  </p>
                )}
              </div>

              <div className="flex-1">
                <label class="lg:text-[15px] text-[13px]  font-medium">
                  Business Email
                </label>
                <input
                  {...register("businessEmail")}
                  defaultValue={profile?.businessEmail}
                  class={`${errors.businessEmail ? "border-red-500" : "border-[#B7B7B7]"} w-full mt-0.5 lg:text-[14px] text-[13px] bg-[#F5F5F5] px-4 py-2.5 rounded-md border-0 outline-none`}
                  type="text"
                />
                {errors.businessEmail && (
                  <p className="text-red-500 text-[12px] mt-1 ml-1">
                    {errors.businessEmail.message}
                  </p>
                )}
              </div>
            </div>

            <div className="flex gap-5">
              <div className="flex-1">
                <label class="lg:text-[15px] text-[13px] font-medium">
                  Business Phone Number
                </label>
                <input
                  {...register("businessMobileNumber")}
                  defaultValue={profile?.businessMobileNumber}
                  class={`${errors.businessMobileNumber ? "border-red-500" : "border-[#B7B7B7]"} w-full mt-0.5 lg:text-[14px] text-[13px] bg-[#F5F5F5] px-4 py-2.5 rounded-md border-0 outline-none`}
                  type="text"
                />
                {errors.businessMobileNumber && (
                  <p className="text-red-500 text-[12px] mt-1 ml-1">
                    {errors.businessMobileNumber.message}
                  </p>
                )}
              </div>

              <div className="flex-1">
                <label class="lg:text-[15px] text-[13px]  font-medium">
                  Business Address
                </label>
                <input
                  {...register("businessAddress")}
                  defaultValue={profile?.businessAddress}
                  class={`${errors.businessAddress ? "border-red-500" : "border-[#B7B7B7]"} w-full mt-0.5 lg:text-[14px] text-[13px] bg-[#F5F5F5] px-4 py-2.5 rounded-md border-0 outline-none`}
                  type="text"
                />
                {errors.businessAddress && (
                  <p className="text-red-500 text-[12px] mt-1 ml-1">
                    {errors.businessAddress.message}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        <div class="border-gray-300 mt-4 border lg:rounded-2xl rounded-md px-6 pt-5 pb-6">
          <h3 class="lg:text-[17px] text-[16px] text-[#353535] font-medium">
            Bank Details
          </h3>

          <div class="mt-5 space-y-4">
            <div className="flex gap-5">
              <div className="flex-1">
                <label class="lg:text-[15px] text-[13px] font-medium">
                  Account Holder Name
                </label>
                <input
                  {...register("accountHolderName")}
                  defaultValue={profile?.accountHolderName}
                  class={`${errors.accountHolderName ? "border-red-500" : "border-[#B7B7B7]"} w-full mt-0.5 lg:text-[14px] text-[13px] bg-[#F5F5F5] px-4 py-2.5 rounded-md border-0 outline-none`}
                  type="text"
                />
                {errors.accountHolderName && (
                  <p className="text-red-500 text-[12px] mt-1 ml-1">
                    {errors.accountHolderName.message}
                  </p>
                )}
              </div>

              <div className="flex-1">
                <label class="lg:text-[15px] text-[13px]  font-medium">
                  Account Number
                </label>
                <input
                  {...register("accountNumber")}
                  defaultValue={profile?.accountNumber}
                  class={`${errors.accountNumber ? "border-red-500" : "border-[#B7B7B7]"} w-full mt-0.5 lg:text-[14px] text-[13px] bg-[#F5F5F5] px-4 py-2.5 rounded-md border-0 outline-none`}
                  type="text"
                />
                {errors.accountNumber && (
                  <p className="text-red-500 text-[12px] mt-1 ml-1">
                    {errors.accountNumber.message}
                  </p>
                )}
              </div>
            </div>

            <div className="flex gap-5">
              <div className="flex-1">
                <label class="lg:text-[15px] text-[13px] font-medium">
                  IFSC Code
                </label>
                <input
                  {...register("ifscCode")}
                  defaultValue={profile?.ifscCode}
                  class={`${errors.ifscCode ? "border-red-500" : "border-[#B7B7B7]"} w-full mt-0.5 lg:text-[14px] text-[13px] bg-[#F5F5F5] px-4 py-2.5 rounded-md border-0 outline-none`}
                  type="text"
                />
                {errors.ifscCode && (
                  <p className="text-red-500 text-[12px] mt-1 ml-1">
                    {errors.ifscCode.message}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        <div class="border-gray-300 mt-4 border lg:rounded-2xl rounded-md px-6 pt-5 pb-6">
          <h3 class="lg:text-[17px] text-[16px] text-[#353535] font-medium">
            Pickup Address
          </h3>

          <div class="mt-5 space-y-4">
            <div className="flex gap-5">
              <div className="flex-1">
                <label class="lg:text-[15px] text-[13px] font-medium">
                  Name
                </label>
                <input
                  {...register("pickupAddressName")}
                  defaultValue={profile?.pickupAddressName}
                  class={`${errors.pickupAddressName ? "border-red-500" : "border-[#B7B7B7]"} w-full mt-0.5 lg:text-[14px] text-[13px] bg-[#F5F5F5] px-4 py-2.5 rounded-md border-0 outline-none`}
                  type="text"
                />
                {errors.pickupAddressName && (
                  <p className="text-red-500 text-[12px] mt-1 ml-1">
                    {errors.pickupAddressName.message}
                  </p>
                )}
              </div>

              <div className="flex-1">
                <label class="lg:text-[15px] text-[13px]  font-medium">
                  Phone Number
                </label>
                <input
                  {...register("pickupPhoneNumber")}
                  defaultValue={profile?.pickupPhoneNumber}
                  class={`${errors.pickupPhoneNumber ? "border-red-500" : "border-[#B7B7B7]"} w-full mt-0.5 lg:text-[14px] text-[13px] bg-[#F5F5F5] px-4 py-2.5 rounded-md border-0 outline-none`}
                  type="text"
                />
                {errors.pickupPhoneNumber && (
                  <p className="text-red-500 text-[12px] mt-1 ml-1">
                    {errors.pickupPhoneNumber.message}
                  </p>
                )}
              </div>
            </div>

            <div className="flex gap-5">
              <div className="flex-1">
                <label class="lg:text-[15px] text-[13px] font-medium">
                  Pin Code
                </label>
                <input
                  {...register("pickupPinCode")}
                  defaultValue={profile?.pickupPinCode}
                  class={`${errors.pickupPinCode ? "border-red-500" : "border-[#B7B7B7]"} w-full mt-0.5 lg:text-[14px] text-[13px] bg-[#F5F5F5] px-4 py-2.5 rounded-md border-0 outline-none`}
                  type="text"
                />
                {errors.pickupPinCode && (
                  <p className="text-red-500 text-[12px] mt-1 ml-1">
                    {errors.pickupPinCode.message}
                  </p>
                )}
              </div>

              <div className="flex-1">
                <label class="lg:text-[15px] text-[13px] font-medium">
                  Address
                </label>
                <input
                  {...register("pickupAddress")}
                  defaultValue={profile?.pickupAddress}
                  class={`${errors.pickupAddress ? "border-red-500" : "border-[#B7B7B7]"} w-full mt-0.5 lg:text-[14px] text-[13px] bg-[#F5F5F5] px-4 py-2.5 rounded-md border-0 outline-none`}
                  type="text"
                />
                {errors.pickupAddress && (
                  <p className="text-red-500 text-[12px] mt-1 ml-1">
                    {errors.pickupAddress.message}
                  </p>
                )}
              </div>
            </div>

            <div className="flex gap-5">
              <div className="flex-1">
                <label class="lg:text-[15px] text-[13px] font-medium">
                  Locality
                </label>
                <input
                  {...register("pickupLocality")}
                  defaultValue={profile?.pickupLocality}
                  class={`${errors.pickupLocality ? "border-red-500" : "border-[#B7B7B7]"} w-full mt-0.5 lg:text-[14px] text-[13px] bg-[#F5F5F5] px-4 py-2.5 rounded-md border-0 outline-none`}
                  type="text"
                />
                {errors.pickupLocality && (
                  <p className="text-red-500 text-[12px] mt-1 ml-1">
                    {errors.pickupLocality.message}
                  </p>
                )}
              </div>

              <div className="flex-1">
                <label class="lg:text-[15px] text-[13px] font-medium">
                  City
                </label>
                <input
                  {...register("pickupCity")}
                  defaultValue={profile?.pickupCity}
                  class={`${errors.pickupCity ? "border-red-500" : "border-[#B7B7B7]"} w-full mt-0.5 lg:text-[14px] text-[13px] bg-[#F5F5F5] px-4 py-2.5 rounded-md border-0 outline-none`}
                  type="text"
                />
                {errors.pickupCity && (
                  <p className="text-red-500 text-[12px] mt-1 ml-1">
                    {errors.pickupCity.message}
                  </p>
                )}
              </div>
            </div>

            <div className="flex gap-5">
              <div className="flex-1">
                <label class="lg:text-[15px] text-[13px] font-medium">
                  State
                </label>
                <input
                  {...register("pickupState")}
                  defaultValue={profile?.pickupState}
                  class={`${errors.pickupState ? "border-red-500" : "border-[#B7B7B7]"} w-full mt-0.5 lg:text-[14px] text-[13px] bg-[#F5F5F5] px-4 py-2.5 rounded-md border-0 outline-none`}
                  type="text"
                />
                {errors.pickupState && (
                  <p className="text-red-500 text-[12px] mt-1 ml-1">
                    {errors.pickupState.message}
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
                <CircularProgress sx={{ color: "white" }} size={18} />
              ) : (
                <span className="font-medium lg:text-[14px] text-[12px]">
                  Save Changes
                </span>
              )}
            </Button>
          </div>
        </div>
      </form>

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

export default Profile;
