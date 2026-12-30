import {
  Avatar,
  Box,
  Chip,
  LinearProgress,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import GroupsOutlinedIcon from "@mui/icons-material/GroupsOutlined";
import { useTablePagination } from "../../UILibrary/data-display/useTablePagination";

export default function DepartmentViewTable({ title, subtitle, employees = [] }) {
  const { visibleRows, pagination } = useTablePagination(employees);

  return (
    <Paper
      sx={{
        mt: 2,
        overflow: "hidden",
        borderRadius: 3,
        border: "1px solid #e3ebe6",
        boxShadow: "0 8px 24px rgba(27, 52, 39, .05)",
      }}
    >
      <Box
        sx={{
          px: { xs: 2, sm: 2.5 },
          py: 2,
          background: "linear-gradient(135deg, #f2faf6 0%, #ffffff 75%)",
          borderBottom: "1px solid #e7eee9",
        }}
      >
        <Stack direction="row" spacing={1.2} alignItems="center">
          <Box
            sx={{
              width: 38,
              height: 38,
              display: "grid",
              placeItems: "center",
              borderRadius: 2,
              color: "#2f7e5d",
              backgroundColor: "#dcefe7",
            }}
          >
            <GroupsOutlinedIcon fontSize="small" />
          </Box>
          <Box>
            <Typography sx={{ color: "#293a35", fontSize: 15, fontWeight: 800 }}>
              {title}
            </Typography>
            <Typography sx={{ mt: 0.25, color: "#899791", fontSize: 11 }}>
              {subtitle}
            </Typography>
          </Box>
        </Stack>
      </Box>

      <TableContainer>
        <Table size="small">
          <TableHead>
            <TableRow sx={{ backgroundColor: "#fbfdfc" }}>
              <TableCell sx={{ color: "#819088", fontSize: 10, fontWeight: 800, textTransform: "uppercase" }}>
                Employee
              </TableCell>
              <TableCell sx={{ color: "#819088", fontSize: 10, fontWeight: 800, textTransform: "uppercase" }}>
                Designation
              </TableCell>
              <TableCell sx={{ color: "#819088", fontSize: 10, fontWeight: 800, textTransform: "uppercase" }}>
                Performance
              </TableCell>
              <TableCell sx={{ color: "#819088", fontSize: 10, fontWeight: 800, textTransform: "uppercase" }}>
                Status
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {employees.length ? visibleRows.map((employee) => (
              <TableRow key={employee.id} hover>
                <TableCell>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <Avatar sx={{ width: 32, height: 32, fontSize: 11, color: "#2f7e5d", backgroundColor: "#e2f2e9" }}>
                      {employee.avatar}
                    </Avatar>
                    <Typography sx={{ color: "#293a35", fontSize: 12, fontWeight: 700 }}>
                      {employee.name}
                    </Typography>
                  </Stack>
                </TableCell>
                <TableCell sx={{ color: "#718079", fontSize: 12 }}>
                  {employee.designation}
                </TableCell>
                <TableCell sx={{ minWidth: 160 }}>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <LinearProgress
                      variant="determinate"
                      value={employee.performance}
                      sx={{
                        flex: 1,
                        height: 7,
                        borderRadius: 7,
                        backgroundColor: "#e7f0eb",
                        "& .MuiLinearProgress-bar": { borderRadius: 7, backgroundColor: "#2f7e5d" },
                      }}
                    />
                    <Typography sx={{ color: "#49665a", fontSize: 11, fontWeight: 800 }}>
                      {employee.performance}%
                    </Typography>
                  </Stack>
                </TableCell>
                <TableCell>
                  <Chip
                    label={employee.performance >= 85 ? "On track" : "Needs focus"}
                    size="small"
                    sx={{
                      height: 24,
                      color: employee.performance >= 85 ? "#23734f" : "#a05d14",
                      backgroundColor: employee.performance >= 85 ? "#e8f6ed" : "#fff4df",
                      fontSize: 10,
                      fontWeight: 700,
                    }}
                  />
                </TableCell>
              </TableRow>
            )) : (
              <TableRow>
                <TableCell colSpan={4}>
                  <Typography sx={{ py: 3, textAlign: "center", color: "#899791", fontSize: 12 }}>
                    No employees available for this department.
                  </Typography>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
      {pagination}
    </Paper>
  );
}
