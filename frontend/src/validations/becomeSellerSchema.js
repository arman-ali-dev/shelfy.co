import * as yup from "yup";

export const becomeSellerSchema = yup.object({
  businessName: yup
    .string()
    .trim()
    .max(100, "Business name cannot exceed 100 characters")
    .required("Business name is required"),

  businessEmail: yup
    .string()
    .trim()
    .email("Please provide a valid email address")
    .max(150, "Email cannot exceed 150 characters")
    .required("Business email is required"),

  businessPhoneNumber: yup
    .number()
    .typeError("Business phone number must be a number")
    .integer("Invalid phone number")
    .required("Business phone number is required"),

  businessAddress: yup.string().trim().required("Business address is required"),

  accountNumber: yup
    .number()
    .typeError("Account number must be a number")
    .integer("Account number must be a whole number")
    .positive("Account number must be greater than zero")
    .required("Account number is required"),

  accountHolderName: yup
    .string()
    .trim()
    .max(100, "Account holder name cannot exceed 100 characters")
    .required("Account holder name is required"),

  ifscCode: yup
    .string()
    .trim()
    .max(20, "IFSC Code cannot exceed 20 characters")
    .required("IFSC Code is required"),

  gstin: yup.string().trim().required("GSTIN is required"),

  pickupAddressName: yup
    .string()
    .trim()
    .max(100, "Pickup address name cannot exceed 100 characters")
    .required("Pickup address name is required"),

  pickupPhoneNumber: yup
    .string()
    .matches(/^\d{10}$/, "Pickup phone number must be exactly 10 digits")
    .required("Pickup phone number is required"),

  pickupPinCode: yup.string().trim().required("Pickup pin code is required"),

  pickupAddress: yup
    .string()
    .trim()
    .max(150, "Pickup address cannot exceed 150 characters")
    .required("Pickup address is required"),

  pickupLocality: yup
    .string()
    .trim()
    .max(100, "Pickup locality cannot exceed 100 characters")
    .required("Pickup locality is required"),

  pickupCity: yup
    .string()
    .trim()
    .max(100, "Pickup city cannot exceed 100 characters")
    .required("Pickup city is required"),

  pickupState: yup
    .string()
    .trim()
    .max(100, "Pickup state cannot exceed 100 characters")
    .required("Pickup state is required"),
});
