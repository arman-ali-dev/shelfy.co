import * as yup from "yup";

export const categorySchema = yup.object({
  name: yup
    .string()
    .trim()
    .max(100, "Name cannot exceed 100 characters")
    .required("Category name is required"),

  description: yup.string().trim().required("Description is required"),

  image: yup
    .string()
    .url("Please enter a valid image URL")
    .required("Image is required"),

  parentCategoryId: yup.string().required("Parent category is required"),
});
