import AddPhotoAlternateIcon from "@mui/icons-material/AddPhotoAlternate";
import {
  Alert,
  Button,
  CircularProgress,
  FormControl,
  FormHelperText,
  IconButton,
  MenuItem,
  Select,
  Snackbar,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { Controller, useFieldArray, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { productSchema } from "../../../validations/productSchema";
import { uploadToCloudinary } from "../../../util/uploadToCloudinary";
import { createProduct } from "../../../store/seller/productSlice";

const colors = [
  "Red",
  "Blue",
  "Green",
  "Black",
  "White",
  "Yellow",
  "Purple",
  "Orange",
  "Pink",
];

const inputClass =
  "outline-0 w-full border text-[16px] pr-4 pl-4 py-3 rounded-md";

const inputCls = (hasError) =>
  `${inputClass} ${hasError ? "border-red-500" : "border-[#B7B7B7]"}`;

const ErrText = ({ msg }) =>
  msg ? <p className="text-red-500 text-[12px] mt-1 ml-1">{msg}</p> : null;

const selectClass =
  "border border-gray-400 rounded-md w-full outline-none text-[15px]! rounded-md h-[48px] box-border";

const selectSx = {
  "& .MuiOutlinedInput-notchedOutline": { border: "none" },
  "& .MuiSelect-select": {
    paddingLeft: "16px",
    display: "flex",
    alignItems: "center",
  },
  "&:hover": { boxShadow: "0 0 0 1px #bcbcbc" },
};

const emptyVariant = {
  images: [],
  mrpPrice: "",
  sellingPrice: "",
  discount: 0,
  stock: "",
  color: "",
  size: "",
  specifications: {},
  keyFeatures: [],
};

const AddProduct = () => {
  const dispatch = useDispatch();

  const {
    register,
    handleSubmit,
    control,
    watch,
    setValue,
    getValues,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(productSchema),
    mode: "onBlur",
    defaultValues: {
      name: "",
      description: "",
      categoryId: "",
      isBestSeller: false,
      variants: [emptyVariant],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "variants",
  });

  const [specInputs, setSpecInputs] = useState({});
  const [featureInputs, setFeatureInputs] = useState({});
  const [uploadingId, setUploadingId] = useState(null);

  const [snack, setSnack] = useState({
    open: false,
    type: "success",
    message: "",
  });
  const showSnack = (type, message) =>
    setSnack({ open: true, type, message: String(message) });

  const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10 MB

  const handleImageUpload = async (e, index, id) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    const tooBig = files.find((file) => file.size > MAX_FILE_SIZE);
    if (tooBig) {
      showSnack("error", "Image size must be less than 10 MB");
      e.target.value = "";
      return;
    }

    try {
      setUploadingId(id);

      const urls = await Promise.all(
        files.map((file) => uploadToCloudinary(file)),
      );

      const current = getValues(`variants.${index}.images`) || [];
      setValue(`variants.${index}.images`, [...current, ...urls], {
        shouldValidate: true,
        shouldDirty: true,
      });
    } catch (err) {
      showSnack("error", err.message || "Image upload failed");
    } finally {
      setUploadingId(null);
      e.target.value = "";
    }
  };
  const removeImage = (index, imgIndex) => {
    const current = getValues(`variants.${index}.images`) || [];
    setValue(
      `variants.${index}.images`,
      current.filter((_, i) => i !== imgIndex),
      { shouldValidate: true, shouldDirty: true },
    );
  };

  const handlePriceChange = (index, fieldName, value) => {
    const mrp = Number(
      fieldName === "mrpPrice"
        ? value
        : getValues(`variants.${index}.mrpPrice`),
    );
    const sell = Number(
      fieldName === "sellingPrice"
        ? value
        : getValues(`variants.${index}.sellingPrice`),
    );
    const discount =
      mrp > 0 && sell >= 0 && sell <= mrp
        ? Math.round(((mrp - sell) / mrp) * 100)
        : 0;
    setValue(`variants.${index}.discount`, discount);
  };

  const addSpec = (index, id) => {
    const key = specInputs[id]?.key?.trim();
    const value = specInputs[id]?.value?.trim();
    if (!key || !value) return;

    const current = getValues(`variants.${index}.specifications`) || {};
    setValue(
      `variants.${index}.specifications`,
      { ...current, [key]: value },
      { shouldValidate: true, shouldDirty: true },
    );
    setSpecInputs((p) => ({ ...p, [id]: { key: "", value: "" } }));
  };

  const removeSpec = (index, key) => {
    const current = { ...getValues(`variants.${index}.specifications`) };
    delete current[key];
    setValue(`variants.${index}.specifications`, current, {
      shouldValidate: true,
      shouldDirty: true,
    });
  };

  const addFeature = (index, id) => {
    const feature = featureInputs[id]?.trim();
    if (!feature) return;

    const current = getValues(`variants.${index}.keyFeatures`) || [];
    setValue(`variants.${index}.keyFeatures`, [...current, feature], {
      shouldValidate: true,
      shouldDirty: true,
    });
    setFeatureInputs((p) => ({ ...p, [id]: "" }));
  };

  const removeFeature = (index, fIndex) => {
    const current = getValues(`variants.${index}.keyFeatures`) || [];
    setValue(
      `variants.${index}.keyFeatures`,
      current.filter((_, i) => i !== fIndex),
      { shouldValidate: true, shouldDirty: true },
    );
  };

  const onSubmit = async (data) => {
    const payload = {
      ...data,
      categoryId: Number(data.categoryId),
      variants: data.variants.map((v) => ({
        ...v,
        mrpPrice: Number(v.mrpPrice),
        sellingPrice: Number(v.sellingPrice),
        discount: Number(v.discount),
        stock: Number(v.stock),
      })),
    };

    console.log(payload);

    try {
      await dispatch(createProduct(payload)).unwrap();
      showSnack("success", "Product created");
      reset();
      setSpecInputs({});
      setFeatureInputs({});
    } catch (err) {
      showSnack("error", err?.message || err || "Something went wrong");
    }
  };

  const watchedVariants = watch("variants");

  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="space-y-4">
          <div>
            <input
              {...register("name")}
              placeholder="Name"
              type="text"
              id="name"
              className={inputCls(errors.name)}
            />
            <ErrText msg={errors.name?.message} />
          </div>

          <div>
            <textarea
              rows={4}
              {...register("description")}
              id="description"
              placeholder="Description"
              className={`${inputCls(errors.description)} resize-none`}
            />
            <ErrText msg={errors.description?.message} />
          </div>

          <div>
            <Controller
              name="categoryId"
              control={control}
              render={({ field }) => (
                <Select
                  {...field}
                  fullWidth
                  displayEmpty
                  className={`${selectClass} ${errors.categoryId ? "border-red-500" : ""}`}
                  sx={selectSx}
                >
                  <MenuItem value="">Category</MenuItem>
                  <MenuItem value="1">Men</MenuItem>
                  <MenuItem value="2">Women</MenuItem>
                  <MenuItem value="3">Electronics</MenuItem>
                </Select>
              )}
            />
            <ErrText msg={errors.categoryId?.message} />
          </div>
        </div>

        <div>
          <h2 className="text-lg font-semibold mt-6">Variants</h2>

          {fields.map((field, vIndex) => {
            const vErr = errors.variants?.[vIndex];
            const images = watchedVariants?.[vIndex]?.images || [];
            const specs = watchedVariants?.[vIndex]?.specifications || {};
            const features = watchedVariants?.[vIndex]?.keyFeatures || [];
            const discount = watchedVariants?.[vIndex]?.discount || 0;
            const isUploading = uploadingId === field.id;

            return (
              <div
                key={field.id}
                className="border rounded-xl mt-4 p-4 space-y-4 relative"
              >
                <div className="absolute top-3 right-3">
                  <IconButton
                    size="small"
                    color="error"
                    disabled={fields.length === 1}
                    onClick={() => remove(vIndex)}
                  >
                    <CloseIcon fontSize="small" />
                  </IconButton>
                </div>

                <div>
                  <label className="block font-medium mb-2">Images</label>

                  <div className="flex gap-3 flex-wrap">
                    <label className="relative" htmlFor={`file-${vIndex}`}>
                      <span className="lg:w-24 lg:h-24 w-16 h-16 cursor-pointer flex items-center justify-center p-3 border rounded-md border-gray-400">
                        <AddPhotoAlternateIcon
                          sx={{ fontSize: { xs: 18, md: 22 } }}
                          className="text-gray-700"
                        />
                      </span>

                      {isUploading && (
                        <div className="absolute left-0 right-0 top-0 bottom-0 flex justify-center items-center bg-white/50 rounded-md">
                          <CircularProgress size={28} />
                        </div>
                      )}
                    </label>

                    <input
                      id={`file-${vIndex}`}
                      type="file"
                      accept="image/*"
                      multiple
                      disabled={isUploading}
                      style={{ display: "none" }}
                      onChange={(e) => handleImageUpload(e, vIndex, field.id)}
                    />

                    {images.map((img, i) => (
                      <div key={i} className="relative">
                        <img
                          src={img}
                          alt=""
                          className="w-20 h-20 rounded-md object-cover"
                        />
                        <div className="absolute top-0 right-0">
                          <IconButton
                            size="small"
                            onClick={() => removeImage(vIndex, i)}
                          >
                            <CloseIcon sx={{ color: "red" }} fontSize="small" />
                          </IconButton>
                        </div>
                      </div>
                    ))}
                  </div>

                  <ErrText
                    msg={vErr?.images?.message || vErr?.images?.root?.message}
                  />
                </div>

                <div className="flex gap-4">
                  <div className="flex-1">
                    <input
                      {...register(`variants.${vIndex}.sellingPrice`, {
                        onChange: (e) =>
                          handlePriceChange(
                            vIndex,
                            "sellingPrice",
                            e.target.value,
                          ),
                      })}
                      type="number"
                      min="0"
                      placeholder="Selling Price *"
                      className={inputCls(vErr?.sellingPrice)}
                    />
                    <ErrText msg={vErr?.sellingPrice?.message} />
                  </div>

                  <div className="flex-1">
                    <input
                      {...register(`variants.${vIndex}.mrpPrice`, {
                        onChange: (e) =>
                          handlePriceChange(vIndex, "mrpPrice", e.target.value),
                      })}
                      type="number"
                      min="0"
                      placeholder="MRP Price *"
                      className={inputCls(vErr?.mrpPrice)}
                    />
                    <ErrText msg={vErr?.mrpPrice?.message} />
                  </div>
                </div>

                {discount > 0 && (
                  <p className="text-green-600 text-[13px] -mt-2">
                    Discount: {discount}% off
                  </p>
                )}

                <div className="flex gap-4">
                  <div className="flex-1">
                    <input
                      {...register(`variants.${vIndex}.stock`)}
                      type="number"
                      min="0"
                      placeholder="Stock *"
                      className={inputCls(vErr?.stock)}
                    />
                    <ErrText msg={vErr?.stock?.message} />
                  </div>

                  <div className="flex-1">
                    <Controller
                      name={`variants.${vIndex}.color`}
                      control={control}
                      render={({ field: f }) => (
                        <FormControl fullWidth error={!!vErr?.color}>
                          <Select {...f} displayEmpty>
                            <MenuItem value="">Color *</MenuItem>
                            {colors.map((c) => (
                              <MenuItem key={c} value={c}>
                                {c}
                              </MenuItem>
                            ))}
                          </Select>
                          {vErr?.color && (
                            <FormHelperText>
                              {vErr.color.message}
                            </FormHelperText>
                          )}
                        </FormControl>
                      )}
                    />
                  </div>

                  <div className="flex-1">
                    <input
                      {...register(`variants.${vIndex}.size`)}
                      type="text"
                      placeholder="Size *"
                      className={inputCls(vErr?.size)}
                    />
                    <ErrText msg={vErr?.size?.message} />
                  </div>
                </div>

                <div>
                  <h2 className="text-lg font-semibold mt-6">Specifications</h2>

                  <div className="flex gap-4 mt-4">
                    <input
                      type="text"
                      placeholder="Key"
                      className={inputCls(false)}
                      value={specInputs[field.id]?.key || ""}
                      onChange={(e) =>
                        setSpecInputs((p) => ({
                          ...p,
                          [field.id]: { ...p[field.id], key: e.target.value },
                        }))
                      }
                    />

                    <input
                      type="text"
                      placeholder="Value"
                      className={inputCls(false)}
                      value={specInputs[field.id]?.value || ""}
                      onChange={(e) =>
                        setSpecInputs((p) => ({
                          ...p,
                          [field.id]: { ...p[field.id], value: e.target.value },
                        }))
                      }
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          addSpec(vIndex, field.id);
                        }
                      }}
                    />

                    <Button
                      variant="contained"
                      sx={{ background: "black" }}
                      onClick={() => addSpec(vIndex, field.id)}
                    >
                      Add
                    </Button>
                  </div>

                  <ErrText msg={vErr?.specifications?.message} />
                </div>

                <div className="space-y-1">
                  {Object.entries(specs).map(([key, value]) => (
                    <div
                      key={key}
                      className="flex justify-between items-center p-2 border rounded-md"
                    >
                      <span>
                        {key}: {value}
                      </span>
                      <IconButton
                        size="small"
                        onClick={() => removeSpec(vIndex, key)}
                      >
                        <CloseIcon fontSize="small" />
                      </IconButton>
                    </div>
                  ))}
                </div>

                <div>
                  <h2 className="text-lg font-semibold">Key Features</h2>

                  <div className="flex gap-4 mt-4">
                    <input
                      type="text"
                      placeholder="Feature"
                      className={inputCls(false)}
                      value={featureInputs[field.id] || ""}
                      onChange={(e) =>
                        setFeatureInputs((p) => ({
                          ...p,
                          [field.id]: e.target.value,
                        }))
                      }
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          addFeature(vIndex, field.id);
                        }
                      }}
                    />
                    <Button
                      variant="contained"
                      sx={{ background: "black" }}
                      onClick={() => addFeature(vIndex, field.id)}
                    >
                      Add
                    </Button>
                  </div>

                  <ErrText
                    msg={
                      vErr?.keyFeatures?.message ||
                      vErr?.keyFeatures?.root?.message
                    }
                  />
                </div>

                <ul className="list-disc ml-5">
                  {features.map((f, i) => (
                    <li key={i} className="flex justify-between items-center">
                      {f}
                      <IconButton
                        size="small"
                        onClick={() => removeFeature(vIndex, i)}
                      >
                        <CloseIcon fontSize="small" />
                      </IconButton>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}

          <ErrText msg={errors.variants?.message} />
        </div>

        <Button
          variant="outlined"
          onClick={() => append(emptyVariant)}
          sx={{
            borderColor: "black",
            color: "black",
            textTransform: "capitalize",
            paddingY: "12px",
          }}
          fullWidth
        >
          <span> + Add Variant</span>
        </Button>

        <div className="mt-4">
          <p className="font-medium mb-2">Product Type</p>

          <label className="flex items-center gap-2 mt-2 cursor-pointer">
            <input type="checkbox" {...register("isBestSeller")} />
            Best Seller
          </label>
        </div>

        <Button
          disabled={isSubmitting || uploadingId !== null}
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
              Add Product
            </span>
          )}
        </Button>
      </form>

      <Snackbar
        open={snack.open}
        autoHideDuration={3000}
        onClose={() => setSnack((p) => ({ ...p, open: false }))}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert severity={snack.type} sx={{ width: "100%", fontSize: "13px" }}>
          {snack.message}
        </Alert>
      </Snackbar>
    </div>
  );
};

export default AddProduct;
