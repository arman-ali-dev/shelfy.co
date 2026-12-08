import * as yup from "yup";

export const sellerSchema = yup.object({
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
    .max(10, "Phone number cannot exceed 10 characters")
    .required("Phone number is required"),

  businessName: yup
    .string()
    .trim()
    .max(100, "Business name cannot exceed 100 characters")
    .required("Business name is required"),

  businessEmail: yup
    .string()
    .trim()
    .email("Please provide a valid business email address")
    .max(150, "Business email cannot exceed 150 characters")
    .required("Business email is required"),

  businessMobileNumber: yup
    .number()
    .typeError("Business phone number must be a number")
    .integer("Business phone number must be a whole number")
    .required("Business phone number is required"),

  businessAddress: yup.string().trim().required("Business address is required"),

  businessLogo: yup.string().nullable().notRequired(),

  banner: yup.string().nullable().notRequired(),

  accountNumber: yup
    .number()
    .typeError("Account number must be a number")
    .integer("Account number must be a whole number")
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

  pickupPinCode: yup.string().required("Pickup pin code is required"),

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
