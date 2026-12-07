import * as yup from "yup";
import { createVariantSchema } from "./variantSchema";

export const createProductSchema = yup.object({
  name: yup
    .string()
    .trim()
    .max(150, "Name cannot exceed 150 characters")
    .required("Product name is required"),

  description: yup.string().trim().required("Description is required"),

  categoryId: yup
    .number()
    .typeError("Category is required")
    .positive("Please select a valid category")
    .integer("Invalid category")
    .required("Category is required"),

  variants: yup
    .array()
    .of(createVariantSchema)
    .min(1, "At least one variant is required")
    .required("At least one variant is required"),

  isBestSeller: yup.boolean().default(false),
});
