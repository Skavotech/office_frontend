import { useState } from "react";
import {
  Avatar,
  Box,
  Chip,
  FormControl,
  IconButton,
  InputLabel,
  Menu,
  MenuItem,
  Select,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";
import FilterListIcon from "@mui/icons-material/FilterList";
import SearchIcon from "@mui/icons-material/Search";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutlineOutlined";
import CancelOutlinedIcon from "@mui/icons-material/CancelOutlined";

import { useTablePagination } from "../../UILibrary/data-display/useTablePagination";

const getInitials = (name = "") =>
  name
    .split(" ")
    .map((word) => word.charAt(0))
    .join("")
    .slice(0, 2)
    .toUpperCase();

const formatDate = (date) =>
  date
    ? new Date(date).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
    : "-";

const leaveStatusSx = (status) => {
  const styles = {
    APPROVED: {
      backgroundColor: "#eaf8f0",
      border: "1px solid #ccebd9",
      color: "#25805a",
    },
    PENDING: {
      backgroundColor: "#fff6e6",
      border: "1px solid #f4dfb7",
      color: "#b66a08",
    },
    REJECTED: {
      backgroundColor: "#fff0ef",
      border: "1px solid #f3d0cd",
      color: "#c94d47",
    },
  };

  return {
    height: 27,
    borderRadius: "8px",
    fontSize: 9.5,
    fontWeight: 700,
    ...styles[status],
    "& .MuiChip-label": { px: 1.1 },
  };
};

const leaveTableSx = {
  minWidth: 950,
  tableLayout: "fixed",
  "& .MuiTableHead-root": { backgroundColor: "#f8faf9" },
  "& .MuiTableHead-root .MuiTableCell-root": {
    color: "#708078",
    fontSize: 10,
    fontWeight: 700,
    letterSpacing: "0.055em",
    textTransform: "uppercase",
    whiteSpace: "nowrap",
    px: 1.5,
    py: 1.4,
    borderBottom: "1px solid #e9efec",
  },
  "& .MuiTableBody-root .MuiTableCell-root": {
    color: "#53645d",
    fontSize: 11.5,
    fontWeight: 500,
    px: 1.5,
    py: 1.7,
    borderBottom: "1px solid #f0f3f1",
  },
  "& .MuiTableBody-root .MuiTableRow-root:hover": {
    backgroundColor: "#fbfdfc",
  },
};

export default function LeaveRequests({
  requests,
  search,
  setSearch,
  departmentFilter,
  setDepartmentFilter,
  statusFilter,
  setStatusFilter,
  onView,
  onApprove,
  onReject,
}) {
  const [filterAnchor, setFilterAnchor] = useState(null);
  const filterOpen = Boolean(filterAnchor);
  const { visibleRows, pagination } = useTablePagination(requests);

  return (
    <Box sx={{ p: 3 }}>
      <Stack
        direction="row"
        spacing={1.5}
        alignItems="center"
        justifyContent="space-between"
        sx={{ mb: 2 }}
      >
        <TextField
          size="small"
          placeholder="Search employee or leave..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          sx={{ minWidth: { xs: 0, sm: 300 }, flex: 1 }}
          InputProps={{
            startAdornment: <SearchIcon fontSize="small" sx={{ mr: 1 }} />,
          }}
        />
        <IconButton
          onClick={(event) => setFilterAnchor(event.currentTarget)}
          aria-label="Open leave request filters"
          sx={{
            width: 40,
            height: 40,
            border: "1px solid #dce5e0",
            borderRadius: "9px",
            color: filterOpen ? "#2f7e5d" : "#607268",
            backgroundColor: filterOpen ? "#eef8f1" : "#fff",
          }}
        >
          <FilterListIcon fontSize="small" />
        </IconButton>
      </Stack>

      <Menu
        anchorEl={filterAnchor}
        open={filterOpen}
        onClose={() => setFilterAnchor(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "right" }}
        slotProps={{ paper: { sx: { p: 1.5, width: 240 } } }}
      >
        <Typography sx={{ px: 1, pb: 1, fontSize: 12, fontWeight: 700 }}>
          Filter requests
        </Typography>
        <FormControl fullWidth size="small" sx={{ mb: 1.2 }}>
          <InputLabel>Department</InputLabel>
          <Select
            value={departmentFilter}
            label="Department"
            onChange={(event) => setDepartmentFilter(event.target.value)}
          >
            <MenuItem value="ALL">All Departments</MenuItem>
            <MenuItem value="Development">Development</MenuItem>
            <MenuItem value="Digital Marketing">Digital Marketing</MenuItem>
            <MenuItem value="Sales">Sales</MenuItem>
            <MenuItem value="QA">QA</MenuItem>
          </Select>
        </FormControl>
        <FormControl fullWidth size="small">
          <InputLabel>Status</InputLabel>
          <Select
            value={statusFilter}
            label="Status"
            onChange={(event) => setStatusFilter(event.target.value)}
          >
            <MenuItem value="ALL">All Status</MenuItem>
            <MenuItem value="PENDING">Pending</MenuItem>
            <MenuItem value="APPROVED">Approved</MenuItem>
            <MenuItem value="REJECTED">Rejected</MenuItem>
          </Select>
        </FormControl>
      </Menu>

      <TableContainer sx={{ overflowX: "auto" }}>
        <Table sx={leaveTableSx}>
          <TableHead>
            <TableRow>
              <TableCell>Employee</TableCell>
              <TableCell>Department</TableCell>
              <TableCell>Leave Type</TableCell>
              <TableCell>From</TableCell>
              <TableCell>To</TableCell>
              <TableCell>Days</TableCell>
              <TableCell>Status</TableCell>
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {requests.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} align="center">
                  <Typography color="text.secondary" sx={{ py: 4 }}>
                    No leave requests found.
                  </Typography>
                </TableCell>
              </TableRow>
            ) : (
              visibleRows.map((request) => (
                <TableRow key={request.id} hover>
                  <TableCell>
                    <Stack direction="row" spacing={1.5} alignItems="center">
                      <Avatar
                        sx={{
                          width: 34,
                          height: 34,
                          borderRadius: "10px",
                          fontSize: 11,
                          fontWeight: 800,
                          background:
                            "linear-gradient(135deg, #eaf6f0 0%, #dceee6 100%)",
                          border: "1px solid #d5e8df",
                          color: "#2d765c",
                        }}
                      >
                        {getInitials(request.employee)}
                      </Avatar>
                      <Typography
                      sx={{
                        color: "#293b34",
                        fontSize: 12,
                        fontWeight: 700,
                      }}
                    >
                      {request.employee}
                    </Typography>
                    </Stack>
                  </TableCell>
                  <TableCell>{request.department}</TableCell>
                  <TableCell>{request.leaveType}</TableCell>
                  <TableCell>{formatDate(request.from)}</TableCell>
                  <TableCell>{formatDate(request.to)}</TableCell>
                  <TableCell>{request.days}</TableCell>
                  <TableCell>
                    <Chip
                      size="small"
                      label={request.status}
                      sx={leaveStatusSx(request.status)}
                    />
                  </TableCell>
                  <TableCell align="right">
                    <IconButton
                      onClick={() => onView(request)}
                      sx={{ color: "#2d7a5f" }}
                    >
                      <VisibilityOutlinedIcon sx={{ fontSize: 16 }} />
                    </IconButton>
                    {request.status === "PENDING" && (
                      <>
                        <IconButton
                          onClick={() => onApprove(request.id)}
                          sx={{ color: "#25805a" }}
                        >
                          <CheckCircleOutlineIcon sx={{ fontSize: 16 }} />
                        </IconButton>
                        <IconButton
                          onClick={() => onReject(request)}
                          sx={{ color: "#c94d47" }}
                        >
                          <CancelOutlinedIcon sx={{ fontSize: 16 }} />
                        </IconButton>
                      </>
                    )}
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>
      {pagination}
    </Box>
  );
}
