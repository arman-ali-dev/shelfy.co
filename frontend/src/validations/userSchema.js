import * as yup from "yup";

export const userProfileSchema = yup.object({
  fullName: yup
    .string()
    .trim()
    .max(100, "Full name cannot exceed 100 characters")
    .required("Full name is required"),

  email: yup
    .string()
    .trim()
    .email("Please provide a valid email address")
    .max(150, "Email cannot exceed 150 characters")
    .required("Email is required"),

  phoneNumber: yup
    .string()
    .matches(/^[6-9]\d{9}$/, "Please enter a valid 10-digit phone number")
    .required("Phone number is required"),

  profileImage: yup.string().nullable().notRequired(),
});
