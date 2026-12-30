import { useState } from "react";
import TablePagination from "@mui/material/TablePagination";

const ROWS_PER_PAGE = 5;

export const useTablePagination = (rows) => {
  const [page, setPage] = useState(0);
  const pageCount = Math.ceil(rows.length / ROWS_PER_PAGE);
  const currentPage = Math.min(page, Math.max(0, pageCount - 1));

  return {
    page: currentPage,
    visibleRows: rows.slice(
      currentPage * ROWS_PER_PAGE,
      (currentPage + 1) * ROWS_PER_PAGE
    ),
    pagination: (
      <TablePagination
        component="div"
        count={rows.length}
        page={currentPage}
        rowsPerPage={ROWS_PER_PAGE}
        rowsPerPageOptions={[ROWS_PER_PAGE]}
        onPageChange={(_event, nextPage) => setPage(nextPage)}
        labelRowsPerPage="Rows:"
      />
    ),
  };
};
