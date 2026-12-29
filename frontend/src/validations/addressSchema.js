import * as yup from "yup";

export const addressSchema = yup.object({
  name: yup
    .string()
    .trim()
    .max(100, "Name cannot exceed 100 characters")
    .required("Name is required"),

  phoneNumber: yup
    .string()
    .max(10, "Phone number cannot exceed 10 characters")
    .required("Phone number is required"),

  pinCode: yup
    .string()
    .max(50, "Pin code cannot exceed 50 characters")
    .required("Pin code is required"),

  address: yup
    .string()
    .trim()
    .max(150, "Address cannot exceed 150 characters")
    .required("Address is required"),

  locality: yup
    .string()
    .trim()
    .max(100, "Locality cannot exceed 100 characters")
    .required("Locality is required"),

  city: yup
    .string()
    .trim()
    .max(100, "City cannot exceed 100 characters")
    .required("City is required"),

  state: yup
    .string()
    .trim()
    .max(100, "State cannot exceed 100 characters")
    .required("State is required"),
});
