import { Children } from "react";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableFooter from "@mui/material/TableFooter";
import TableRow from "@mui/material/TableRow";
import { useTablePagination } from "./useTablePagination";

const ROWS_PER_PAGE = 5;

export const PaginatedTableBody = ({ children, ...tableBodyProps }) => {
  const rows = Children.toArray(children);
  const { visibleRows, pagination } = useTablePagination(rows);

  return (
    <>
      <TableBody {...tableBodyProps}>{visibleRows}</TableBody>
      {rows.length > ROWS_PER_PAGE && (
        <TableFooter>
          <TableRow>
            <TableCell colSpan={100} sx={{ borderBottom: 0, p: 0 }}>
              {pagination}
            </TableCell>
          </TableRow>
        </TableFooter>
      )}
    </>
  );
};
