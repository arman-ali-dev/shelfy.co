import * as yup from "yup";

export const couponSchema = yup.object({
  code: yup
    .string()
    .trim()
    .max(20, "Code cannot exceed 20 characters")
    .required("Code is required"),

  discount: yup
    .number()
    .typeError("Discount must be a number")
    .min(0, "Discount cannot be less than 0")
    .max(100, "Discount cannot exceed 100")
    .required("Discount is required"),

  minOrderAmount: yup
    .number()
    .typeError("Minimum order amount must be a number")
    .positive("Minimum order amount must be greater than zero")
    .integer("Minimum order amount must be a whole number")
    .required("Minimum order amount is required"),

  startDate: yup
    .date()
    .typeError("Start date is required")
    .required("Start date is required"),

  endDate: yup
    .date()
    .typeError("End date is required")
    .min(yup.ref("startDate"), "End date must be after or equal to start date")
    .required("End date is required"),

  usageLimit: yup
    .number()
    .typeError("Usage limit must be a number")
    .positive("Usage limit must be greater than zero")
    .integer("Usage limit must be a whole number")
    .required("Usage limit is required"),
});
