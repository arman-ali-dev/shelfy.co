import Box from "@mui/material/Box";
import CancelOutlinedIcon from "@mui/icons-material/CancelOutlined";
import {
  Alert,
  Button,
  CircularProgress,
  IconButton,
  Rating,
  Snackbar,
} from "@mui/material";
import AddPhotoAlternateIcon from "@mui/icons-material/AddPhotoAlternate";
import CloseIcon from "@mui/icons-material/Close";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { reviewSchema } from "../../validations/reviewSchema";
import { useState } from "react";
import { uploadToCloudinary } from "../../util/uploadToCloudinary";
import { useDispatch } from "react-redux";
import { createReview } from "../../store/customer/reviewSlice";

const MAX_IMAGES = 3;
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB

const ReviewForm = ({ productId, handleClose }) => {
  const dispatch = useDispatch();
  const {
    register,
    control,
    handleSubmit,
    getValues,
    reset,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(reviewSchema),
    mode: "onBlur",
    defaultValues: {
      ratingValue: "",
      comment: "",
      images: [],
    },
  });

  const images = watch("images") || [];
  const [uploading, setUploading] = useState(false);
  const [snack, setSnack] = useState({
    open: false,
    type: "success",
    message: "",
  });

  const showSnack = (type, message) => setSnack({ open: true, type, message });

  const handleImageUpload = async (e) => {
    const input = e.target;
    const files = Array.from(input.files || []);
    if (!files.length) return;

    if (images.length + files.length > MAX_IMAGES) {
      showSnack("error", `You can upload up to ${MAX_IMAGES} images`);
      input.value = "";
      return;
    }

    if (files.some((file) => file.size > MAX_FILE_SIZE)) {
      showSnack("error", "Image size must be less than 5 MB");
      input.value = "";
      return;
    }

    try {
      setUploading(true);
      const urls = await Promise.all(files.map(uploadToCloudinary));
      setValue("images", [...(getValues("images") || []), ...urls], {
        shouldValidate: true,
        shouldDirty: true,
      });
    } catch (err) {
      showSnack("error", err.message || "Image upload failed");
    } finally {
      setUploading(false);
      input.value = "";
    }
  };

  const removeImage = (imgIndex) => {
    setValue(
      "images",
      images.filter((_, i) => i !== imgIndex),
      { shouldValidate: true, shouldDirty: true },
    );
  };

  const onSubmit = async (data) => {
    const payload = {
      ...data,
      ratingValue: Number(data.ratingValue),
    };

    try {
      await dispatch(
        createReview({
          data: payload,
          productId,
        }),
      ).unwrap();
      reset();
      handleClose();
    } catch (err) {
      showSnack("error", err?.message || err || "Something went wrong");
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
          width: { xs: "95%", lg: 900 },
          maxHeight: "90vh",
          overflowY: "auto",
          bgcolor: "background.paper",
          boxShadow: 24,
          p: { xs: 2, md: 4 },
          borderRadius: 5,
        }}
      >
        <div className="flex justify-between items-start">
          <div>
            <h2 className="text-[22px] font-medium">Write Review</h2>
            <p>Share your thoughts about this product</p>
          </div>
          <IconButton onClick={handleClose}>
            <CancelOutlinedIcon />
          </IconButton>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-7">
          <h2 className="text-[18px]">Overall Rating*</h2>
          <Controller
            name="ratingValue"
            control={control}
            render={({ field }) => (
              <Rating
                name={field.name}
                size="large"
                value={Number(field.value) || 0}
                onChange={(_, value) => field.onChange(value ?? "")}
                onBlur={field.onBlur}
              />
            )}
          />
          {errors.ratingValue && (
            <p className="text-red-500 text-[12px]">
              {errors.ratingValue.message}
            </p>
          )}

          <div className="mt-4">
            <p className="lg:text-[16px] text-[14px]">Add Photos (Optional)</p>
            <p className="text-[12px] mb-2">
              Up to {MAX_IMAGES} images, max 5MB each.
            </p>

            <div className="flex flex-wrap gap-5">
              {images.length < MAX_IMAGES && (
                <label className="lg:w-24 lg:h-24 w-16 h-16 cursor-pointer flex items-center justify-center border rounded-md border-gray-400">
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    hidden
                    disabled={uploading}
                    onChange={handleImageUpload}
                  />
                  {uploading ? (
                    <CircularProgress size={28} sx={{ color: "#000" }} />
                  ) : (
                    <AddPhotoAlternateIcon className="text-gray-700" />
                  )}
                </label>
              )}

              {images.map((image, index) => (
                <div className="relative" key={image}>
                  <img
                    className="lg:w-24 lg:h-24 w-16 h-16 rounded-lg object-cover"
                    src={image}
                    alt={`Review ${index + 1}`}
                  />
                  <IconButton
                    onClick={() => removeImage(index)}
                    size="small"
                    color="error"
                    sx={{ position: "absolute", top: 0, right: 0 }}
                  >
                    <CloseIcon sx={{ fontSize: "1rem" }} />
                  </IconButton>
                </div>
              ))}
            </div>
            {errors.images && (
              <p className="text-red-500 text-[12px] mt-1">
                {errors.images.message}
              </p>
            )}
          </div>

          <div className="mt-5">
            <label htmlFor="comment" className="lg:text-[15px] text-[14px]">
              Your Review*
            </label>
            <textarea
              id="comment"
              {...register("comment")}
              placeholder="Share details about your experience..."
              className="w-full mt-1 lg:text-[14px] text-[13px] bg-[#F5F5F5] px-4 py-2.5 rounded-md resize-none border-0 outline-none"
              rows={4}
            />
            {errors.comment && (
              <p className="text-red-500 text-[12px]">
                {errors.comment.message}
              </p>
            )}
          </div>

          <div className="mt-8 text-right">
            <Button
              type="button"
              onClick={handleClose}
              sx={{
                border: "1px solid #000",
                marginRight: 1,
                color: "black",
                paddingX: 4,
                textTransform: "capitalize",
              }}
            >
              <span className="text-[14px]">Cancel</span>
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting || uploading}
              sx={{
                background: "#000",
                border: "1px solid #000",
                color: "white",
                paddingX: 4,
                textTransform: "capitalize",
                height: "38px",
              }}
            >
              {isSubmitting ? (
                <CircularProgress size={14} sx={{ color: "#fff" }} />
              ) : (
                <span className="text-[14px]">Submit</span>
              )}
            </Button>
          </div>
        </form>
      </Box>

      <Snackbar
        open={snack.open}
        autoHideDuration={3000}
        onClose={() => setSnack((prev) => ({ ...prev, open: false }))}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert severity={snack.type} sx={{ width: "100%", fontSize: "13px" }}>
          {snack.message}
        </Alert>
      </Snackbar>
    </>
  );
};

export default ReviewForm;
