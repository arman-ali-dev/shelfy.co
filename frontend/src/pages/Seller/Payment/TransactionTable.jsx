import { styled } from "@mui/material/styles";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell, { tableCellClasses } from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { Pagination, Skeleton } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { fetchTransactions } from "../../../store/seller/transactionSlice";

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: theme.palette.common.black,
    color: theme.palette.common.white,
  },
  [`&.${tableCellClasses.body}`]: {
    fontSize: 14,
  },
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  "&:nth-of-type(odd)": {
    backgroundColor: theme.palette.action.hover,
  },
  "&:last-child td, &:last-child th": {
    border: 0,
  },
}));

const TransactionTable = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchTransactions());
  }, [dispatch]);

  const { loading, transactions } = useSelector(
    (state) => state.sellerTransaction,
  );

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  // Pagination
  const [page, setPage] = useState(1);
  const rowsPerPage = 6;

  const startIndex = (page - 1) * rowsPerPage;
  const endIndex = startIndex + rowsPerPage;
  const paginatedTransactions = transactions?.slice(startIndex, endIndex);
  const totalPages = Math.ceil(transactions?.length / rowsPerPage) || 1;
  return (
    <>
      <TableContainer component={Paper}>
        <Table sx={{ minWidth: 700 }} aria-label="customized table">
          <TableHead>
            <TableRow>
              <StyledTableCell>Date</StyledTableCell>
              <StyledTableCell align="right">Customer Name</StyledTableCell>
              <StyledTableCell align="right">Order</StyledTableCell>
              <StyledTableCell align="right">Amount</StyledTableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading
              ? Array.from(new Array(5)).map((_, index) => (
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
                  </TableRow>
                ))
              : paginatedTransactions?.map((t) => (
                  <StyledTableRow key={t?.id}>
                    <StyledTableCell component="th" scope="row">
                      {formatDate(t.createdAt)}
                    </StyledTableCell>
                    <StyledTableCell align="right">
                      {t.customerName}
                    </StyledTableCell>
                    <StyledTableCell align="right">{t.orderId}</StyledTableCell>
                    <StyledTableCell align="right">{t.amount}</StyledTableCell>
                  </StyledTableRow>
                ))}

            {paginatedTransactions?.length === 0 && (
              <TableRow>
                <TableCell colSpan={4} align="center">
                  No transactions found.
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
    </>
  );
};

export default TransactionTable;
