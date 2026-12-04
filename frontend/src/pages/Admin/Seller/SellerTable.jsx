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

const SellerTable = () => {
  const { sellers, loading } = useSelector((state) => state.adminSeller);

  // Pagination
  const [page, setPage] = useState(1);
  const rowsPerPage = 4;

  const startIndex = (page - 1) * rowsPerPage;
  const endIndex = startIndex + rowsPerPage;
  const paginatedSellers = sellers?.slice(startIndex, endIndex);
  const totalPages = Math.ceil(sellers?.length / rowsPerPage) || 1;

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };

  return (
    <>
      <TableContainer
        component={Paper}
        sx={{
          maxWidth: "100%",
          overflowX: "auto",
        }}
      >
        <Table
          stickyHeader
          sx={{ minWidth: 1200 }}
          aria-label="customized table"
        >
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Name</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Business Name</TableCell>
              <TableCell>GSTIN</TableCell>
              <TableCell>Registered On</TableCell>
              <TableCell>Verified</TableCell>
              <TableCell>Active</TableCell>
              <TableCell>Total Orders</TableCell>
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
              : paginatedSellers?.map((s) => (
                  <TableRow key={s.id}>
                    <TableCell>{s.id}</TableCell>
                    <TableCell>{s.fullName}</TableCell>
                    <TableCell>{s.email}</TableCell>
                    <TableCell>{s.businessName}</TableCell>
                    <TableCell>{s.gstin}</TableCell>
                    <TableCell>{formatDate(s.createdAt)}</TableCell>
                    <TableCell>Yes</TableCell>
                    <TableCell>Yes</TableCell>
                    <TableCell>234</TableCell>
                  </TableRow>
                ))}

            {paginatedSellers?.length === 0 && (
              <TableRow>
                <TableCell colSpan={8} align="center">
                  No sellers found.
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

export default SellerTable;
