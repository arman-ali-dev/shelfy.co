import { useDispatch, useSelector } from "react-redux";
import deleteIcon from "../../../assets/delete.png";
import editIcon from "../../../assets/tabler_edit.png";
import { removeAddress } from "../../../store/customer/addressSlice";
import { useState } from "react";
import { Alert, Box, CircularProgress, Modal, Snackbar } from "@mui/material";
import EditAddressForm from "./EditAddressForm";

const AddressCard = ({ address }) => {
  const dispatch = useDispatch();
  const { deletedId } = useSelector((state) => state.address);

  const [openSnack, setOpenSnack] = useState(false);
  const [snackMessage, setSnackMessage] = useState("");
  const [snackType, setSnackType] = useState("success");

  const handleDelete = async () => {
    try {
      await dispatch(removeAddress(address.id)).unwrap();
      setSnackType("success");
      setSnackMessage("Address deleted");
      setOpenSnack(true);
    } catch (err) {
      setSnackType("error");
      setSnackMessage(err);
      setOpenSnack(true);
    }
  };

  // edit address

  const [openEditAddressForm, setOpenEditAddressForm] = useState(false);
  const handleCloseEditAddressForm = () => setOpenEditAddressForm(false);

  const handleOpenEditAddressForm = () => {
    setOpenEditAddressForm(true);
  };
  return (
    <>
      <div className="lg:p-5 p-3 border border-gray-300 rounded-md flex">
        <div className="lg:space-y-3 space-y-1.5 lg:pt-3">
          <h1 className="font-bold lg:text-[16px] text-[12px]">
            {address.name}
          </h1>
          <p className="lg:text-[16px] text-[12px]">
            {address.address}, {address.locality}, {address.city},{" "}
            {address.state} - {address.pincode}
          </p>

          <p className="lg:text-[16px] text-[12px]">
            <strong>Mobile No. : </strong>
            +91 {address.phoneNumber}
          </p>
          <div className="mt-5 flex gap-3">
            <button
              onClick={handleOpenEditAddressForm}
              className="lg:text-[13px] cursor-pointer text-[12px] rounded-md bg-[#F5F5F5] px-3 py-1 flex items-start font-medium gap-1"
            >
              <img className="w-4 mt-px!" src={editIcon} alt="" />
              Edit
            </button>

            <button
              onClick={handleDelete}
              disabled={deletedId === address.id}
              className={`lg:text-[13px] text-[12px] text-[#FF0000] rounded-md bg-[#F5F5F5] px-3 py-1 ${deletedId === address.id ? "cursor-not-allowed" : "cursor-pointer"}  flex items-center font-medium gap-1 `}
            >
              {deletedId === address.id ? (
                <CircularProgress color="red" size={12} />
              ) : (
                <>
                  <img className="w-4 mt-[0.5px]!" src={deleteIcon} alt="" />
                  Delete
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      <Snackbar
        open={openSnack}
        autoHideDuration={3000}
        onClose={() => setOpenSnack(false)}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert
          onClose={() => setOpenSnack(false)}
          severity={snackType}
          sx={{ width: "100%", fontSize: "13px" }}
        >
          {snackMessage}
        </Alert>
      </Snackbar>

      <Modal open={openEditAddressForm} onClose={handleCloseEditAddressForm}>
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: { xs: "100%", md: 500 },
            bgcolor: "background.paper",
            boxShadow: 24,
            p: { xs: 3, lg: 4 },
            borderRadius: "8px",
          }}
        >
          <EditAddressForm
            address={address}
            handleClose={handleCloseEditAddressForm}
          />
        </Box>
      </Modal>
    </>
  );
};

export default AddressCard;
