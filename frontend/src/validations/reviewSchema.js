import * as yup from "yup";

export const reviewSchema = yup.object({
  ratingValue: yup
    .number()
    .typeError("Rating must be a number")
    .min(1, "Rating must be at least 1")
    .max(5, "Rating cannot be more than 5")
    .required("Rating is required"),

  comment: yup
    .string()
    .trim()
    .min(3, "Comment must be at least 3 characters")
    .max(1000, "Comment cannot exceed 1000 characters")
    .required("Comment is required"),

  images: yup
    .array()
    .of(yup.string().trim().required("Image URL cannot be blank"))
    .max(5, "Maximum 5 images are allowed")
    .nullable()
    .notRequired(),
});
