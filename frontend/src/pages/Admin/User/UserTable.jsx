import {
  Pagination,
  Paper,
  Skeleton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import { useState } from "react";
import { useSelector } from "react-redux";

const UserTable = () => {
  const { users, loading } = useSelector((state) => state.adminUser);

  // Pagination
  const [page, setPage] = useState(1);
  const rowsPerPage = 4;

  const startIndex = (page - 1) * rowsPerPage;
  const endIndex = startIndex + rowsPerPage;
  const paginatedUsers = users?.slice(startIndex, endIndex);
  const totalPages = Math.ceil(users?.length / rowsPerPage) || 1;

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };
  return (
    <>
      <TableContainer component={Paper}>
        <Table sx={{ minWidth: 700 }} aria-label="customized table">
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell align="right">Name</TableCell>
              <TableCell align="right">Email</TableCell>
              <TableCell align="right">Phone no.</TableCell>
              <TableCell align="right">Registered On</TableCell>
              <TableCell align="right">Total Orders</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading
              ? Array.from(new Array(4)).map((_, index) => (
                  <TableRow key={index}>
                    <TableCell>
                      <Skeleton variant="text" width="20%" />
                    </TableCell>

                    <TableCell align="right">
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
                  </TableRow>
                ))
              : paginatedUsers.map((u) => (
                  <TableRow key={u.id}>
                    <TableCell>{u.id}</TableCell>
                    <TableCell align="right">{u.fullName}</TableCell>
                    <TableCell align="right">{u.email}</TableCell>
                    <TableCell align="right">{u.phoneNumber}</TableCell>
                    <TableCell align="right">
                      {formatDate(u.createdAt)}
                    </TableCell>
                    <TableCell align="right">10</TableCell>
                  </TableRow>
                ))}

            {paginatedUsers?.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} align="center">
                  No users found.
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
    </>
  );
};

export default UserTable;
