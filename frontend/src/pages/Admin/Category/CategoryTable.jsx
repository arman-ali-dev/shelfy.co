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
import EditCategoryForm from "./EditCategoryForm";
import { useDispatch, useSelector } from "react-redux";
import { deleteCategory } from "../../../store/admin/categorySlice";

const CategoryTable = () => {
  const { categories, loading, deleteCategoryId } = useSelector(
    (state) => state.adminCategory,
  );
  const dispatch = useDispatch();

  // Pagination
  const [page, setPage] = useState(1);
  const rowsPerPage = 4;

  const startIndex = (page - 1) * rowsPerPage;
  const endIndex = startIndex + rowsPerPage;
  const paginatedCategories = categories?.slice(startIndex, endIndex);
  const totalPages = Math.ceil(categories?.length / rowsPerPage) || 1;

  // edit category

  const [selectedCategory, setSelectedCategory] = useState(null);
  const [openEditModaL, setOpenEditModal] = useState(false);

  const handleClose = () => {
    setOpenEditModal(false);
  };

  const handleOpen = (category) => {
    setSelectedCategory(category);
    setOpenEditModal(true);
  };

  // delete category

  const [openSnack, setOpenSnack] = useState(false);
  const [snackMessage, setSnackMessage] = useState("");
  const [snackType, setSnackType] = useState("success");

  const handleDelete = async (id) => {
    try {
      await dispatch(deleteCategory(id)).unwrap();
      setSnackType("success");
      setSnackMessage("Category deleted");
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
                  Image
                </TableCell>
                <TableCell sx={{ color: "white", fontWeight: "bold" }}>
                  Name
                </TableCell>
                <TableCell sx={{ color: "white", fontWeight: "bold" }}>
                  Description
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
                        <Skeleton variant="text" width="70%" />
                      </TableCell>
                      <TableCell>
                        <Skeleton variant="text" width="90%" />
                      </TableCell>
                      <TableCell align="right">
                        <Skeleton
                          variant="rectangular"
                          width={60}
                          height={30}
                        />
                      </TableCell>
                    </TableRow>
                  ))
                : paginatedCategories?.map((c) => (
                    <TableRow
                      key={c.id}
                      sx={{
                        "&:last-child td, &:last-child th": { border: 0 },
                      }}
                    >
                      <TableCell component="th" scope="row">
                        <div className="flex gap-1">
                          <img
                            className="w-10 h-12 rounded-md object-cover object-top"
                            src={c.image}
                            alt=""
                          />
                        </div>
                      </TableCell>

                      <TableCell>{c.name}</TableCell>
                      <TableCell sx={{ width: "200px" }}>
                        {c.description.split(" ").slice(0, 10).join(" ")}
                        {c.description.split(" ").length > 10 && "..."}
                      </TableCell>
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
                            disabled={c.id == deleteCategoryId}
                            onClick={() => handleDelete(c.id)}
                            color="error"
                            size="small"
                          >
                            {c.id == deleteCategoryId ? (
                              <CircularProgress size={17} />
                            ) : (
                              <DeleteIcon fontSize="small" />
                            )}
                          </IconButton>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
              {!loading && paginatedCategories?.length === 0 && (
                <TableRow>
                  <TableCell colSpan={4} align="center">
                    No categories found.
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
          <EditCategoryForm
            category={selectedCategory}
            handleClose={handleClose}
          />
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

export default CategoryTable;
