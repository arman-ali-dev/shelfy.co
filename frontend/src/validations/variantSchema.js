import * as yup from "yup";

export const variantSchema = yup.object({
  images: yup
    .array()
    .of(yup.string().trim().required("Image URL cannot be blank"))
    .min(1, "At least one image is required")
    .required("At least one image is required"),

  mrpPrice: yup
    .number()
    .typeError("MRP price must be a number")
    .positive("MRP price must be greater than zero")
    .integer("MRP price must be a whole number")
    .required("MRP price is required"),

  sellingPrice: yup
    .number()
    .typeError("Selling price must be a number")
    .positive("Selling price must be greater than zero")
    .integer("Selling price must be a whole number")
    .required("Selling price is required"),

  discount: yup
    .number()
    .typeError("Discount must be a number")
    .min(0, "Discount cannot be less than 0")
    .max(100, "Discount cannot exceed 100")
    .required("Discount is required"),

  stock: yup
    .number()
    .typeError("Stock must be a number")
    .min(0, "Stock cannot be negative")
    .integer("Stock must be a whole number")
    .required("Stock is required"),

  color: yup
    .string()
    .trim()
    .max(50, "Color cannot exceed 50 characters")
    .required("Color is required"),

  size: yup
    .string()
    .trim()
    .max(50, "Size cannot exceed 50 characters")
    .required("Size is required"),

  specifications: yup
    .object()
    .test(
      "not-empty",
      "At least one specification is required",
      (value) => value && Object.keys(value).length > 0,
    )
    .test(
      "valid-specifications",
      "Specification names and values cannot be blank",
      (value) =>
        !value ||
        Object.entries(value).every(
          ([key, val]) =>
            key.trim() !== "" && typeof val === "string" && val.trim() !== "",
        ),
    )
    .required("Specifications are required"),

  keyFeatures: yup
    .array()
    .of(yup.string().trim().required("Key feature cannot be blank"))
    .min(1, "At least one key feature is required")
    .required("At least one key feature is required"),
});
