import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Skeleton,
  Pagination,
  CircularProgress,
  Modal,
  Snackbar,
  Alert,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { useState } from "react";
import EditCouponForm from "./EditCouponForm";
import { useDispatch, useSelector } from "react-redux";
import { deleteCoupon } from "../../../store/admin/couponSlice";

const CouponCodeTable = () => {
  const { coupons, loading, deleteCouponId } = useSelector(
    (state) => state.adminCoupon,
  );
  const dispatch = useDispatch();

  // Pagination
  const [page, setPage] = useState(1);
  const rowsPerPage = 4;

  const startIndex = (page - 1) * rowsPerPage;
  const endIndex = startIndex + rowsPerPage;
  const paginatedCoupons = coupons?.slice(startIndex, endIndex);
  const totalPages = Math.ceil(coupons?.length / rowsPerPage) || 1;

  // edit coupon

  const [selectedCoupon, setSelectedCoupon] = useState(null);
  const [openEditModaL, setOpenEditModal] = useState(false);

  const handleClose = () => {
    setOpenEditModal(false);
  };

  const handleOpen = (coupon) => {
    setSelectedCoupon(coupon);
    setOpenEditModal(true);
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };

  // delete coupon

  const [openSnack, setOpenSnack] = useState(false);
  const [snackMessage, setSnackMessage] = useState("");
  const [snackType, setSnackType] = useState("success");

  const handleDelete = async (id) => {
    try {
      await dispatch(deleteCoupon(id)).unwrap();
      setSnackType("success");
      setSnackMessage("Coupon deleted");
      setOpenSnack(true);
    } catch (err) {
      setSnackType("error");
      setSnackMessage(err);
      setOpenSnack(true);
    }
  };

  return (
    <>
      <div className="w-full overflow-x-auto">
        <TableContainer
          component={Paper}
          className="shadow-md rounded-xl overflow-hidden"
        >
          <Table
            sx={{
              minWidth: 650,
              "& td, & th": { whiteSpace: "nowrap" },
            }}
            aria-label="responsive table"
          >
            <TableHead>
              <TableRow sx={{ backgroundColor: "#000" }}>
                <TableCell sx={{ color: "white", fontWeight: "bold" }}>
                  Code
                </TableCell>
                <TableCell sx={{ color: "white", fontWeight: "bold" }}>
                  Discount Value
                </TableCell>
                <TableCell sx={{ color: "white", fontWeight: "bold" }}>
                  Min. Order Amount
                </TableCell>
                <TableCell sx={{ color: "white", fontWeight: "bold" }}>
                  Usage Limit
                </TableCell>
                <TableCell sx={{ color: "white", fontWeight: "bold" }}>
                  Start Date
                </TableCell>
                <TableCell sx={{ color: "white", fontWeight: "bold" }}>
                  End Date
                </TableCell>
                <TableCell
                  align="right"
                  sx={{ color: "white", fontWeight: "bold" }}
                >
                  Actions
                </TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {loading
                ? Array.from(new Array(4)).map((_, index) => (
                    <TableRow key={index}>
                      <TableCell>
                        <Skeleton variant="text" width="100%" />
                      </TableCell>

                      <TableCell>
                        <Skeleton variant="text" width="100%" />
                      </TableCell>
                      <TableCell>
                        <Skeleton variant="text" width="100%" />
                      </TableCell>
                      <TableCell>
                        <Skeleton variant="text" width="100%" />
                      </TableCell>
                      <TableCell>
                        <Skeleton variant="text" width="100%" />
                      </TableCell>
                      <TableCell>
                        <Skeleton variant="text" width="100%" />
                      </TableCell>
                      <TableCell align="left" width="0%">
                        <Skeleton variant="rectangular" />
                      </TableCell>
                    </TableRow>
                  ))
                : paginatedCoupons.map((c) => (
                    <TableRow
                      key={c.id}
                      sx={{
                        "&:last-child td, &:last-child th": { border: 0 },
                      }}
                    >
                      <TableCell>{c.code}</TableCell>
                      <TableCell>{c.discount}</TableCell>
                      <TableCell>{c.minOrderAmount}</TableCell>
                      <TableCell>{c.usageLimit}</TableCell>
                      <TableCell>{formatDate(c.startDate)}</TableCell>
                      <TableCell>{formatDate(c.endDate)}</TableCell>
                      <TableCell align="right">
                        <div className="flex justify-end gap-2">
                          <IconButton
                            onClick={() => handleOpen(c)}
                            color="primary"
                            size="small"
                          >
                            <EditIcon fontSize="small" />
                          </IconButton>
                          <IconButton
                            disabled={c.id == deleteCouponId}
                            onClick={() => handleDelete(c.id)}
                            color="error"
                            size="small"
                          >
                            {c.id == deleteCouponId ? (
                              <CircularProgress size={17} />
                            ) : (
                              <DeleteIcon fontSize="small" />
                            )}
                          </IconButton>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}

              {!loading && paginatedCoupons.length === 0 && (
                <TableRow>
                  <TableCell colSpan={8} align="center">
                    No coupons found.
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
            color="primary"
          />
        </div>

        <p className="text-xs text-gray-500 text-center mt-2 lg:hidden">
          Scroll horizontally to view more
        </p>

        <Modal open={openEditModaL} onClose={handleClose}>
          <EditCouponForm coupon={selectedCoupon} handleClose={handleClose} />
        </Modal>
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
    </>
  );
};

export default CouponCodeTable;
