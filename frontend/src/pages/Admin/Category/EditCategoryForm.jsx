import {
  Alert,
  Box,
  Button,
  CircularProgress,
  IconButton,
  MenuItem,
  Select,
  Snackbar,
  TextField,
} from "@mui/material";
import AddPhotoAlternateIcon from "@mui/icons-material/AddPhotoAlternate";
import CancelOutlinedIcon from "@mui/icons-material/CancelOutlined";
import CloseIcon from "@mui/icons-material/Close";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { categorySchema } from "../../../validations/categorySchema";
import { useRef, useState } from "react";
import { useDispatch } from "react-redux";
import { uploadToCloudinary } from "../../../util/uploadToCloudinary";
import { editCategory } from "../../../store/admin/categorySlice";

const inputClass =
  "border border-gray-400 outline-0 mt-0.5 w-full text-[15px] py-3 px-4 rounded-md";

const selectSx = {
  "& .MuiOutlinedInput-notchedOutline": { border: "none" },
  "& .MuiSelect-select": {
    paddingLeft: "16px",
    display: "flex",
    alignItems: "center",
  },
  "&:hover": { boxShadow: "0 0 0 1px #bcbcbc" },
};

const selectClass =
  "border border-gray-400 rounded-md w-full outline-none text-[15px]! rounded-md h-[48px] box-border";

const EditCategoryForm = ({ category, handleClose }) => {
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(categorySchema),
    mode: "onBlur",
    defaultValues: {
      name: category.name || "",
      description: category.description || "",
      image: category.image || "",
      parentCategoryId: category.parentCategoryId || "",
    },
  });

  const [openSnack, setOpenSnack] = useState(false);
  const [snackMessage, setSnackMessage] = useState("");
  const [snackType, setSnackType] = useState("success");

  const dispatch = useDispatch();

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
      console.log(imageUrl);

      setValue("image", imageUrl);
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
      await dispatch(editCategory({ id: category.id, data })).unwrap();
      setSnackType("success");
      setSnackMessage("Category saved");
      setOpenSnack(true);
      handleClose();
      reset();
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
          <h2 className="text-[22px] font-medium">Edit Category</h2>
          <IconButton onClick={handleClose}>
            <CancelOutlinedIcon />
          </IconButton>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 lg:p-4">
          <div>
            <div className="flex gap-5 items-center">
              <input
                {...register("name")}
                type="file"
                accept="image/*"
                id="image"
                style={{ display: "none" }}
                ref={fileInputRef}
                onChange={handleChangeImage}
                name="image"
              />

              <label className="relative" htmlFor="fileInput">
                <span
                  onClick={() => fileInputRef.current.click()}
                  className={`lg:w-24 lg:h-24 w-16 h-16 cursor-pointer flex items-center justify-center p-3 border rounded-md ${errors.image ? "border-red-500" : "border-gray-400"}`}
                >
                  <AddPhotoAlternateIcon
                    sx={{ fontSize: { xs: 18, md: 22 } }}
                    className="text-gray-700"
                  />
                </span>

                {uploading && (
                  <div className="absolute left-0 right-0 top-0 bottom-0 flex justify-center items-center bg-white/50 rounded-md">
                    <CircularProgress size={28} />
                  </div>
                )}
              </label>

              {getValues("image") && (
                <div className="relative">
                  <img
                    className="lg:w-24 rounded-lg lg:h-24 w-16 h-16 object-cover border"
                    src={getValues("image")}
                    alt="Category Image"
                  />
                </div>
              )}
            </div>
            {errors.image && (
              <p className="text-red-500 text-[12px] mt-1 ml-0.5">
                {errors.image.message}
              </p>
            )}
          </div>
          <div>
            <input
              {...register("name")}
              placeholder="Name"
              type="text"
              id="name"
              className={`${inputClass} ${errors.name ? "border-red-500" : ""} `}
            />

            {errors.name && (
              <p className="text-red-500 text-[12px] mt-1 ml-1">
                {errors.name.message}
              </p>
            )}
          </div>
          <div>
            <input
              {...register("description")}
              placeholder="Description"
              type="text"
              id="description"
              className={`${inputClass} ${errors.description ? "border-red-500" : ""}`}
            />

            {errors.description && (
              <p className="text-red-500 text-[12px] mt-1 ml-1">
                {errors.description.message}
              </p>
            )}
          </div>

          <div>
            <Select
              defaultValue={category.parentCategoryId}
              fullWidth
              displayEmpty
              className={`${selectClass} ${errors.parentCategoryId ? "border-red-500" : ""}`}
              sx={selectSx}
              {...register("parentCategoryId")}
            >
              <MenuItem value="">Category</MenuItem>
              <MenuItem value="1">Men</MenuItem>
              <MenuItem value="2">Women</MenuItem>
              <MenuItem value="3">Electronics</MenuItem>
            </Select>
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

export default EditCategoryForm;
