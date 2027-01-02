import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  Skeleton,
  Pagination,
  Box,
  Modal,
  Typography,
  Snackbar,
  Alert,
} from "@mui/material";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { updateOrderStatus } from "../../../store/seller/orderSlice";

const StyledTableCell = (props) => (
  <TableCell
    sx={{
      fontSize: { xs: "12px", md: "14px" },
      padding: { xs: "6px 8px", md: "12px 16px" },
    }}
    {...props}
  />
);

const StyledTableRow = (props) => <TableRow {...props} />;

const statusColors = {
  PENDING: {
    borderColor: "#D97706",
    color: "#D97706",
  },
  CONFIRMED: {
    borderColor: "#2563EB",
    color: "#2563EB",
  },
  SHIPPED: {
    borderColor: "#7C3AED",
    color: "#7C3AED",
  },
  OUT_FOR_DELIVERY: {
    borderColor: "#0891B2",
    color: "#0891B2",
  },
  DELIVERED: {
    borderColor: "#059669",
    color: "#059669",
  },
  CANCELLED: {
    borderColor: "#DC2626",
    color: "#DC2626",
  },
  RETURNED: {
    borderColor: "#EA580C",
    color: "#EA580C",
  },
  REFUNDED: {
    borderColor: "#64748B",
    color: "#64748B",
  },
};

const OrderTable = () => {
  const [openStatusModal, setOpenStatusModal] = useState(false);

  const handleOpenStatusModal = (order) => {
    setSelectedOrder(order);
    setOpenStatusModal(true);
  };

  const handleCloseStatusModal = () => {
    setOpenStatusModal(false);
  };

  const { orders, loading, updatedStatusLoading } = useSelector(
    (state) => state.sellerOrder,
  );
  const [selectedOrder, setSelectedOrder] = useState(null);
  const dispatch = useDispatch();

  const [openSnack, setOpenSnack] = useState(false);
  const [snackMessage, setSnackMessage] = useState("");
  const [snackType, setSnackType] = useState("");

  const handleUpdateStatus = async (status) => {
    try {
      await dispatch(
        updateOrderStatus({
          orderId: selectedOrder?.id,
          status,
        }),
      ).unwrap();
      setSnackType("success");
      setSnackMessage("Status updated");
      setOpenSnack(true);
      handleCloseStatusModal();
    } catch (err) {
      setSnackType("error");
      setSnackMessage(err);
      setOpenSnack(true);
    }
  };

  // Pagination
  const [page, setPage] = useState(1);
  const rowsPerPage = 3;

  const startIndex = (page - 1) * rowsPerPage;
  const endIndex = startIndex + rowsPerPage;
  const paginatedOrders = orders?.slice(startIndex, endIndex);
  const totalPages = Math.ceil(orders?.length / rowsPerPage) || 1;
  return (
    <>
      <div className="w-full overflow-x-auto">
        <TableContainer
          component={Paper}
          className="shadow-md rounded-xl overflow-hidden"
        >
          <Table
            sx={{
              minWidth: { xs: 500, md: 700 },
              "& td, & th": { whiteSpace: "nowrap" },
            }}
            aria-label="responsive order table"
          >
            <TableHead>
              <TableRow sx={{ backgroundColor: "#000" }}>
                {[
                  "Order ID",
                  "Product",
                  "Shipping Address",
                  "Order Status",
                  "Update",
                ].map((header) => (
                  <StyledTableCell
                    key={header}
                    sx={{
                      color: "white",
                      fontWeight: "bold",
                      fontSize: { xs: "11px", md: "14px" },
                    }}
                    align={
                      header == "Product" || header == "Order ID"
                        ? "left"
                        : "right"
                    }
                  >
                    {header}
                  </StyledTableCell>
                ))}
              </TableRow>
            </TableHead>

            <TableBody>
              {loading
                ? Array.from(new Array(5)).map((_, index) => (
                    <TableRow key={index}>
                      <TableCell>
                        <Skeleton
                          variant="rectangular"
                          width={40}
                          height={40}
                        />
                      </TableCell>

                      <TableCell>
                        <Skeleton variant="text" width="90%" height={80} />
                      </TableCell>

                      <TableCell>
                        <Skeleton variant="text" width="100%" />
                      </TableCell>

                      <TableCell align="right">
                        <Box
                          sx={{ display: "flex", justifyContent: "flex-end" }}
                        >
                          <Skeleton
                            variant="rectangular"
                            width={60}
                            height={30}
                          />
                        </Box>
                      </TableCell>

                      <TableCell align="right">
                        <Box
                          sx={{ display: "flex", justifyContent: "flex-end" }}
                        >
                          <Skeleton
                            variant="rectangular"
                            width={60}
                            height={30}
                          />
                        </Box>
                      </TableCell>
                    </TableRow>
                  ))
                : paginatedOrders?.map((order) => (
                    <StyledTableRow>
                      <StyledTableCell>{order.id}</StyledTableCell>

                      <StyledTableCell>
                        <div className="flex flex-col gap-3">
                          {order.orderItems.map((item) => (
                            <div
                              key={item.id}
                              className="flex gap-2 items-center"
                            >
                              <img
                                className="w-12 h-16 md:w-20 md:h-24 rounded-md object-cover"
                                src={item.productImage}
                                alt=""
                              />

                              <div className="flex flex-col text-xs md:text-sm">
                                <span>
                                  {item.productDescription
                                    .split(" ")
                                    .slice(0, 5)
                                    .join(" ")}
                                  {item.productDescription.split(" ").length >
                                    5 && "..."}
                                </span>
                                <span>₹{item.totalAmount}</span>
                                <span>{item.color}</span>
                                <span>Qty: {item.quantity}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </StyledTableCell>

                      <StyledTableCell align="right">
                        <div className="flex flex-col gap-1 text-xs md:text-sm">
                          <span>{order.addressResponse.name}</span>
                          <span>{order.addressResponse.address}</span>
                          <span>{order.addressResponse.city}</span>
                          <span>+91 {order.addressResponse.phoneNumber}</span>
                        </div>
                      </StyledTableCell>

                      <StyledTableCell align="right">
                        <span
                          className="px-2 py-1 text-xs md:text-sm border rounded-full"
                          style={statusColors[order.status]}
                        >
                          {order.status?.replaceAll("_", " ")}
                        </span>
                      </StyledTableCell>

                      <StyledTableCell align="right">
                        <Button
                          onClick={() => handleOpenStatusModal(order)}
                          size="small"
                          variant="outlined"
                          sx={{
                            textTransform: "none",
                            fontSize: { xs: "10px", md: "13px" },
                            borderColor: "#000",
                            color: "#000",
                            "&:hover": {
                              backgroundColor: "#000",
                              color: "#fff",
                            },
                          }}
                        >
                          Status
                        </Button>
                      </StyledTableCell>
                    </StyledTableRow>
                  ))}

              {paginatedOrders?.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} align="center">
                    No orders found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>

        <div className="mt-10 flex justify-center">
          <Pagination
            count={totalPages}
            page={page}
            onChange={(_, value) => setPage(value)}
            variant="outlined"
            shape="rounded"
            color="black"
          />
        </div>

        <p className="text-xs text-gray-500 text-center mt-2 lg:hidden">
          Scroll horizontally to see full table
        </p>

        <Modal
          keepMounted
          open={openStatusModal}
          onClose={handleCloseStatusModal}
          aria-labelledby="status-modal-title"
        >
          <Box
            sx={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              width: 350,
              bgcolor: "background.paper",
              borderRadius: 2,
              p: 3,
              boxShadow: 6,
            }}
          >
            <Typography id="status-modal-title" variant="h6" mb={2}>
              Update Order Status
            </Typography>

            <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
              {[
                "CONFIRMED",
                "SHIPPED",
                "OUT_FOR_DELIVERY",
                "DELIVERED",
                "RETURNED",
                "REFUNDED",
              ].map((status) => (
                <Button
                  key={status}
                  disabled={updatedStatusLoading}
                  onClick={() => handleUpdateStatus(status)}
                  variant="contained"
                  sx={{
                    textTransform: "none",
                    justifyContent: "flex-start",
                    bgcolor: "#000",
                    "&:hover": { bgcolor: "#333" },
                  }}
                >
                  {updatedStatusLoading
                    ? "Updating..."
                    : status.replaceAll("_", " ")}
                </Button>
              ))}
            </Box>
          </Box>
        </Modal>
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

export default OrderTable;
