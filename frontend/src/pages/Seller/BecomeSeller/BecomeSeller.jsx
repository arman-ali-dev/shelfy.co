import { useState } from "react";
import {
  Button,
  CircularProgress,
  IconButton,
  Step,
  StepLabel,
  Stepper,
  TextField,
} from "@mui/material";
import KeyboardBackspaceIcon from "@mui/icons-material/KeyboardBackspace";
import { useNavigate } from "react-router-dom";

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
  const [activeStep, setActiveStep] = useState(0);

  const isLastStep = activeStep === steps.length - 1;
  const currentFields = steps[activeStep].fields;

  const handleBack = () => {
    setActiveStep((prev) => prev - 1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!isLastStep) {
      setActiveStep((prev) => prev + 1);
      return;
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
          onSubmit={handleSubmit}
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
            {currentFields.map(({ name, label, optional, half }) => (
              <div
                key={name}
                className={half ? "col-span-2 md:col-span-1" : "col-span-2"}
              >
                <TextField
                  fullWidth
                  name={name}
                  label={optional ? `${label} (optional)` : label}
                  InputProps={{
                    sx: {
                      "& .MuiInputBase-input": {
                        fontSize: { xs: "13px", md: "16px" },
                        "&::placeholder": {
                          fontSize: { xs: "13px", md: "16px" },
                          color: "#888",
                          opacity: 1,
                        },
                      },
                    },
                  }}
                  InputLabelProps={{
                    sx: { fontSize: { xs: "13px", md: "16px" } },
                  }}
                />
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
              sx={{
                py: { xs: "8px", md: "11px" },
                textTransform: "capitalize",
                background: "#000",
              }}
            >
              <span className="font-medium text-[13px] lg:text-[14px]">
                {isLastStep ? "Become Seller" : "Next"}
              </span>
            </Button>
          </div>
        </form>
      </div>
    </>
  );
};

export default BecomeSeller;
