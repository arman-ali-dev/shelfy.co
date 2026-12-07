import CameraAltOutlinedIcon from "@mui/icons-material/CameraAltOutlined";
import { Alert, Button, CircularProgress, Snackbar } from "@mui/material";
import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { editProfile, fetchProfile } from "../../store/userSlice";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { userProfileSchema } from "../../validations/userSchema";
import userAvatar from "../../assets/userAvatar.webp";
import { uploadToCloudinary } from "../../util/uploadToCloudinary";

const UserDetails = () => {
  const { profile } = useSelector((state) => state.user);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchProfile());
  }, [dispatch]);

  const {
    register,
    handleSubmit,
    setError,
    reset,
    setValue,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(userProfileSchema),
    mode: "onBlur",
    defaultValues: {
      fullName: profile?.fullName || "",
      email: profile?.email || "",
      phoneNumber: profile?.phoneNumber || "",
      profileImage: profile?.profileImage || "",
    },
  });

  useEffect(() => {
    if (profile) {
      reset({
        fullName: profile.fullName || "",
        email: profile.email || "",
        phoneNumber: profile.phoneNumber || "",
        profileImage: profile.profileImage || "",
      });
    }
  }, [profile, reset]);

  const [openSnack, setOpenSnack] = useState(false);
  const [snackMessage, setSnackMessage] = useState("");
  const [snackType, setSnackType] = useState("success");

  const fileInputRef = useRef(null);
  const [uploading, setUploading] = useState(false);

  const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

  const handleChangeImage = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > MAX_FILE_SIZE) {
      setSnackType("error");
      setSnackMessage("Image size must be less than 10 MB");
      setOpenSnack(true);
      return;
    }

    try {
      setUploading(true);
      const imageUrl = await uploadToCloudinary(file);

      setValue("profileImage", imageUrl);
    } catch (err) {
      setSnackType("error");
      setSnackMessage(err.message || "Image upload failed");
      setOpenSnack(true);
    } finally {
      setUploading(false);
    }
  };

  const onSubmit = async (data) => {
    console.log(data);

    try {
      await dispatch(editProfile(data)).unwrap();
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
        <div className="border-gray-300 border lg:rounded-2xl rounded-md px-6 pt-5 pb-6">
          <h3 className="lg:text-[17px] text-[16px] font-medium mb-4">
            Profile Picture
          </h3>

          <div className="flex lg:gap-8 gap-5 items-center">
            <div className="relative">
              <img
                className="lg:w-32.5 lg:h-32.5 w-20 h-20 rounded-full object-cover"
                src={getValues("profileImage") || userAvatar}
                alt=""
              />

              {uploading && (
                <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center">
                  <div className="w-6 h-6 border-[3px] border-white border-t-transparent rounded-full animate-spin"></div>
                </div>
              )}
            </div>

            <div>
              <button
                type="button"
                onClick={() => fileInputRef.current.click()}
                className="bg-black/10 cursor-pointer lg:text-[16px] text-[13px] px-6 py-2.5 gap-1.5 rounded-sm font-medium flex items-center"
              >
                <CameraAltOutlinedIcon />
                Change Photo
              </button>

              <input
                {...register("name")}
                type="file"
                accept="image/*"
                id="image"
                ref={fileInputRef}
                onChange={handleChangeImage}
                className="hidden"
              />

              <p className="text-[#676767] lg:text-[11px] text-[8px] mt-1.5 font-medium">
                JPG, GIF or PNG. Max size 2MB.
              </p>
            </div>
          </div>
        </div>
        <div class="border-gray-300 mt-4 border lg:rounded-2xl rounded-md px-6 pt-5 pb-6">
          <h3 class="lg:text-[17px] text-[16px] text-[#353535] font-medium">
            Personal Information
          </h3>

          <div className="mt-4">
            <label className="lg:text-[15px] text-[13px] font-medium">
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

          <div className="mt-4">
            <label className="lg:text-[15px] text-[13px] font-medium">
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

          <div className="mt-4">
            <label className="lg:text-[15px] text-[13px] font-medium">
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

          <div className="text-right mt-5">
            <Button
              type="submit"
              disabled={isSubmitting}
              size="medium"
              sx={{
                height: "48px",
                width: "200px",
                textTransform: "capitalize",
                backgroundColor: "#000",
                border: "1px solid #000",
                color: "#fff",
                paddingX: "30px",
                fontSize: "14px",
                borderRadius: "7px",
                position: "relative",
                "&:hover": {
                  backgroundColor: "#111",
                },
              }}
            >
              {isSubmitting && (
                <CircularProgress size={15} sx={{ color: "#fff" }} />
              )}

              {!isSubmitting && (
                <span className="font-medium">Save Changes</span>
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

export default UserDetails;
