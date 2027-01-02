import { useState } from "react";
import {
  Alert,
  Button,
  CircularProgress,
  IconButton,
  Snackbar,
  Step,
  StepLabel,
  Stepper,
  TextField,
} from "@mui/material";
import KeyboardBackspaceIcon from "@mui/icons-material/KeyboardBackspace";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { becomeSellerSchema } from "../../../validations/becomeSellerSchema";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { becomeSellerApi } from "../../../services/customer/sellerService";

const initialValues = {
  businessName: "",
  businessEmail: "",
  businessPhoneNumber: "",
  businessAddress: "",
  accountNumber: "",
  accountHolderName: "",
  ifscCode: "",
  gstin: "",
  pickupAddressName: "",
  pickupPhoneNumber: "",
  pickupPinCode: "",
  pickupAddress: "",
  pickupLocality: "",
  pickupCity: "",
  pickupState: "",
};

const steps = [
  {
    title: "Business",
    fields: [
      {
        name: "businessName",
        label: "Business Name",
      },
      {
        name: "businessEmail",
        label: "Business Email",
        type: "email",
      },
      {
        name: "businessPhoneNumber",
        label: "Business Phone Number",
        type: "number",
      },
      {
        name: "businessAddress",
        label: "Business Address",
      },
    ],
  },
  {
    title: "Bank",
    fields: [
      {
        name: "accountNumber",
        label: "Account Number",
        type: "number",
      },
      {
        name: "accountHolderName",
        label: "Account Holder Name",
      },
      {
        name: "ifscCode",
        label: "IFSC Code",
      },
      {
        name: "gstin",
        label: "GSTIN",
      },
    ],
  },
  {
    title: "Pickup",
    fields: [
      { name: "pickupAddressName", label: "Pickup Address Name" },
      {
        name: "pickupPhoneNumber",
        label: "Pickup Phone Number",
        type: "phone10",
      },
      { name: "pickupPinCode", label: "Pickup Pin Code", half: true },
      { name: "pickupState", label: "Pickup State", half: true },
      { name: "pickupAddress", label: "Pickup Address" },
      { name: "pickupLocality", label: "Pickup Locality", half: true },
      { name: "pickupCity", label: "Pickup City", half: true },
    ],
  },
];

const BecomeSeller = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    setError,
    trigger,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(becomeSellerSchema),
    mode: "onBlur",
    defaultValues: initialValues,
  });

  const [activeStep, setActiveStep] = useState(0);

  const isLastStep = activeStep === steps.length - 1;
  const currentFields = steps[activeStep].fields;

  const handleBack = () => {
    setActiveStep((prev) => prev - 1);
  };

  const handleNext = async () => {
    const currentFieldNames = currentFields.map((field) => field.name);

    const isValid = await trigger(currentFieldNames);

    if (isValid) {
      setActiveStep((prev) => prev + 1);
    }
  };

  const [openSnack, setOpenSnack] = useState(false);
  const [snackMessage, setSnackMessage] = useState("");
  const [snackType, setSnackType] = useState("success");

  const onSubmit = async (data) => {
    try {
      const response = await becomeSellerApi(data);
      localStorage.setItem("token", response.jwt);
      navigate("/");
    } catch (err) {
      setSnackType("error");
      setSnackMessage(err?.message || "Something went wrong!");
      setOpenSnack(true);
    }
  };
  return (
    <>
      <div className="absolute top-20 left-80">
        <IconButton onClick={() => navigate(-1)}>
          <KeyboardBackspaceIcon />
        </IconButton>
      </div>
      <div className="h-screen flex justify-center items-center overflow-hidden px-3 md:px-6">
        <form
          onSubmit={
            isLastStep
              ? handleSubmit(onSubmit)
              : (e) => {
                  e.preventDefault();
                  handleNext();
                }
          }
          className="w-full max-w-xl max-h-full overflow-y-auto rounded-md shadow-lg py-6 px-5 md:px-8"
        >
          <h1 className="text-center font-bold lg:text-3xl text-xl pb-5">
            Become a Seller
          </h1>

          <Stepper activeStep={activeStep} alternativeLabel sx={{ pb: 3 }}>
            {steps.map((step) => (
              <Step key={step.title}>
                <StepLabel
                  sx={{
                    "& .MuiStepLabel-label": {
                      fontSize: { xs: "12px", md: "14px" },
                    },
                    "& .MuiStepIcon-root.Mui-active, & .MuiStepIcon-root.Mui-completed":
                      { color: "#000" },
                  }}
                >
                  {step.title}
                </StepLabel>
              </Step>
            ))}
          </Stepper>
          <div className="grid grid-cols-2 gap-x-5 gap-y-5">
            {currentFields.map(({ name, label, optional, half, type }) => (
              <div
                key={name}
                className={half ? "col-span-2 md:col-span-1" : "col-span-2"}
              >
                <input
                  {...register(name)}
                  type={type === "phone10" ? "tel" : type || "text"}
                  id={name}
                  placeholder={`${label}${optional ? " (optional)" : ""}`}
                  aria-invalid={!!errors[name]}
                  className={`${
                    errors[name] ? "border-red-500" : "border-[#B7B7B7]"
                  } outline-0 w-full border text-[16px] px-4 py-3 rounded-md`}
                />

                {errors[name] && (
                  <p className="text-red-500 text-[12px] mt-1 ml-1">
                    {errors[name].message}
                  </p>
                )}
              </div>
            ))}
          </div>

          <div className="flex gap-3 pt-6">
            <Button
              fullWidth
              variant="outlined"
              onClick={handleBack}
              disabled={activeStep === 0}
              sx={{
                py: { xs: "8px", md: "11px" },
                textTransform: "capitalize",
                color: "#000",
                borderColor: "#000",
              }}
            >
              <span className="font-medium text-[13px] lg:text-[14px]">
                Prev
              </span>
            </Button>

            <Button
              fullWidth
              type="submit"
              variant="contained"
              disabled={isSubmitting}
              sx={{
                py: { xs: "8px", md: "11px" },
                textTransform: "capitalize",
                backgroundColor: "#000",
                "&:hover": {
                  backgroundColor: "#222",
                },
              }}
            >
              <span className="font-medium text-[13px] lg:text-[14px] flex items-center justify-center gap-2">
                {isSubmitting && <CircularProgress size={16} color="inherit" />}
                {isSubmitting
                  ? "Please wait..."
                  : isLastStep
                    ? "Become Seller"
                    : "Next"}
              </span>
            </Button>
          </div>
        </form>
      </div>

      <Snackbar
        open={openSnack}
        autoHideDuration={3000}
        onClose={() => setOpenSnack(false)}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert severity={snackType} sx={{ width: "100%", fontSize: "13px" }}>
          {snackMessage}
        </Alert>
      </Snackbar>
    </>
  );
};

export default BecomeSeller;
