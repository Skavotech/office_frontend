import { useMemo, useState } from "react";
import {
  Badge,
  Box,
  Button,
  Chip,
  Divider,
  FormControl,
  IconButton,
  InputAdornment,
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
import AddIcon from "@mui/icons-material/Add";
import SearchIcon from "@mui/icons-material/Search";
import FilterListIcon from "@mui/icons-material/FilterList";
import CloseIcon from "@mui/icons-material/Close";
import BusinessCenterOutlinedIcon from "@mui/icons-material/BusinessCenterOutlined";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";
import { useTablePagination } from "../../UILibrary/data-display/useTablePagination";

const tableContainerSx = {
  overflowX: "auto",
  "&::-webkit-scrollbar": {
    height: 6,
  },
  "&::-webkit-scrollbar-thumb": {
    backgroundColor: "#dce5e0",
    borderRadius: 10,
  },
};

const tableSx = {
  minWidth: 1050,
  tableLayout: "fixed",
  "& .MuiTableHead-root": {
    backgroundColor: "#f8faf9",
  },
  "& .MuiTableHead-root .MuiTableCell-root": {
    px: 1.5,
    py: 1.4,
    borderBottom: "1px solid #e9efec",
    color: "#708078",
    fontSize: 10,
    fontWeight: 700,
    letterSpacing: "0.055em",
    textTransform: "uppercase",
    whiteSpace: "nowrap",
  },
  "& .MuiTableHead-root .MuiTableCell-root:first-of-type": {
    px: 2.5,
  },
  "& .MuiTableBody-root .MuiTableCell-root": {
    px: 1.5,
    py: 1.6,
    borderBottom: "1px solid #f0f3f1",
    color: "#53645d",
    fontSize: 12,
  },
  "& .MuiTableBody-root .MuiTableCell-root:first-of-type": {
    px: 2.5,
  },
  "& .MuiTableBody-root .MuiTableRow-root": {
    transition: "background-color 0.2s ease",
    "&:hover": {
      backgroundColor: "#fbfdfc",
    },
    "&:last-child td": {
      borderBottom: 0,
    },
  },
};

function StatusChip({ status }) {
  const colorMap = {
    Open: "success",
    Selected: "success",
    Completed: "success",
    Scheduled: "info",
    Interview: "info",
    Screening: "warning",
    "In Progress": "warning",
    Started: "warning",
    "Offer Sent": "info",
    Offer: "info",
    Rejected: "error",
    Closed: "default",
    Pending: "warning",
    Verified: "success",
  };

  return (
    <Chip
      label={status}
      size="small"
      color={colorMap[status] || "default"}
      variant="outlined"
    />
  );
}

export default function JobsTab({
  jobs,
  onCreate,
  onStatusChange,
  onEdit,
  onDelete,
}) {
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("");
  const [status, setStatus] = useState("");
  const [filterAnchor, setFilterAnchor] = useState(null);

  const departments = useMemo(
    () => Array.from(new Set(jobs.map((job) => job.department).filter(Boolean))),
    [jobs]
  );
  const statuses = useMemo(
    () => Array.from(new Set(jobs.map((job) => job.status).filter(Boolean))),
    [jobs]
  );
  const filteredJobs = useMemo(
    () =>
      jobs.filter((job) => {
        const query = search.toLowerCase();
        const matchesSearch = `${job.title} ${job.department} ${job.type}`
          .toLowerCase()
          .includes(query);
        return (
          matchesSearch &&
          (!department || job.department === department) &&
          (!status || job.status === status)
        );
      }),
    [jobs, search, department, status]
  );
  const activeFilterCount = [department, status].filter(Boolean).length;
  const { visibleRows, pagination } = useTablePagination(filteredJobs);

  const clearFilters = () => {
    setDepartment("");
    setStatus("");
  };

  return (
    <Box
      sx={{
        backgroundColor: "#ffffff",
        border: "1px solid #e5ece8",
        borderRadius: "16px",
        overflow: "hidden",
        boxShadow: "0 8px 30px rgba(36, 58, 48, 0.055)",
      }}
    >
      <Box
        sx={{
          minHeight: 74,
          px: { xs: 2, md: 2.5 },
          py: 1.8,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 2,
          flexWrap: "wrap",
          borderBottom: "1px solid #edf1ef",
          background: "linear-gradient(180deg, #ffffff 0%, #fbfdfc 100%)",
        }}
      >
        <Stack direction="row" spacing={1.4} alignItems="center">
          <Box
            sx={{
              width: 40,
              height: 40,
              borderRadius: "11px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: "#edf7f1",
              color: "#2d7a5f",
              border: "1px solid #dceee4",
              flexShrink: 0,
            }}
          >
            <BusinessCenterOutlinedIcon sx={{ fontSize: 21 }} />
          </Box>
          <Box>
            <Typography sx={{ color: "#24362f", fontSize: 15, fontWeight: 700 }}>
              Job Openings
            </Typography>
            <Typography sx={{ color: "#899791", fontSize: 11, mt: 0.35 }}>
              Manage active and closed job positions
            </Typography>
          </Box>
        </Stack>

        <Stack
          direction="row"
          spacing={1.1}
          alignItems="center"
          sx={{ flexWrap: "wrap", justifyContent: "flex-end" }}
        >
          <TextField
            size="small"
            placeholder="Search jobs..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            sx={{
              width: { xs: "100%", sm: 200 },
              "& .MuiOutlinedInput-root": {
                backgroundColor: "#fff",
                borderRadius: 2,
                "&.Mui-focused": {
                  boxShadow: "0 0 0 4px rgba(47, 126, 93, 0.08)",
                },
              },
            }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon sx={{ color: "#94a39b", fontSize: 18 }} />
                </InputAdornment>
              ),
              endAdornment: search ? (
                <InputAdornment position="end">
                  <IconButton size="small" onClick={() => setSearch("")}>
                    <CloseIcon sx={{ fontSize: 14 }} />
                  </IconButton>
                </InputAdornment>
              ) : null,
            }}
          />

          <Badge
            color="success"
            variant="dot"
            invisible={activeFilterCount === 0}
            sx={{ "& .MuiBadge-dot": { right: 6, top: 6 } }}
          >
            <Button
              size="small"
              onClick={(event) => setFilterAnchor(event.currentTarget)}
              startIcon={<FilterListIcon sx={{ fontSize: 17 }} />}
              sx={{
                textTransform: "none",
                fontWeight: 700,
                fontSize: 12.5,
                color: "#2d765c",
                backgroundColor: "#f1f7f4",
                border: "1px solid #dfece5",
                borderRadius: 2,
                px: 1.6,
                height: 40,
              }}
            >
              Filters{activeFilterCount ? ` (${activeFilterCount})` : ""}
            </Button>
          </Badge>

          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={onCreate}
            sx={{ height: 40, borderRadius: 2, textTransform: "none" }}
          >
            Create Job
          </Button>
        </Stack>
      </Box>

      <Menu
        anchorEl={filterAnchor}
        open={Boolean(filterAnchor)}
        onClose={() => setFilterAnchor(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Box sx={{ px: 2, py: 1.6, width: 270 }}>
          <Typography
            sx={{
              fontSize: 10.5,
              fontWeight: 700,
              color: "#708078",
              letterSpacing: "0.055em",
              textTransform: "uppercase",
              mb: 1.4,
            }}
          >
            Filter Jobs
          </Typography>
          <Stack spacing={1.6}>
            <FormControl fullWidth size="small">
              <InputLabel>Department</InputLabel>
              <Select
                value={department}
                label="Department"
                onChange={(event) => setDepartment(event.target.value)}
              >
                <MenuItem value="">All Departments</MenuItem>
                {departments.map((item) => (
                  <MenuItem key={item} value={item}>{item}</MenuItem>
                ))}
              </Select>
            </FormControl>
            <FormControl fullWidth size="small">
              <InputLabel>Status</InputLabel>
              <Select
                value={status}
                label="Status"
                onChange={(event) => setStatus(event.target.value)}
              >
                <MenuItem value="">All Status</MenuItem>
                {statuses.map((item) => (
                  <MenuItem key={item} value={item}>{item}</MenuItem>
                ))}
              </Select>
            </FormControl>
          </Stack>
          <Divider sx={{ my: 1.6 }} />
          <Stack direction="row" justifyContent="space-between">
            <Button
              size="small"
              onClick={clearFilters}
              disabled={!activeFilterCount}
              sx={{ textTransform: "none", color: "#8a978f" }}
            >
              Clear
            </Button>
            <Button
              size="small"
              variant="contained"
              onClick={() => setFilterAnchor(null)}
              sx={{ textTransform: "none", backgroundColor: "#2d765c", boxShadow: "none" }}
            >
              Done
            </Button>
          </Stack>
        </Box>
      </Menu>

      <Chip
        label={`${filteredJobs.length} of ${jobs.length} jobs`}
        size="small"
        sx={{
          m: 2,
          mb: 1.5,
          height: 30,
          borderRadius: "8px",
          backgroundColor: "#f1f7f4",
          border: "1px solid #dfece5",
          color: "#2d765c",
          fontSize: 10.5,
          fontWeight: 700,
        }}
      />

      <TableContainer sx={tableContainerSx}>
          <Table sx={tableSx}>
            <TableHead>
              <TableRow>
                <TableCell>Position</TableCell>
                <TableCell>Department</TableCell>
                <TableCell>Type</TableCell>
                <TableCell>Openings</TableCell>
                <TableCell>Applications</TableCell>
                <TableCell>Shortlisted</TableCell>
                <TableCell>Interviews</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Manage</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {visibleRows.map((job) => (
                <TableRow key={job.id} hover>
                  <TableCell>
                    <Typography fontWeight={700}>{job.title}</Typography>
                    <Typography variant="caption" color="text.secondary">
                      Posted {job.postedDate}
                    </Typography>
                  </TableCell>
                  <TableCell>{job.department}</TableCell>
                  <TableCell>{job.type}</TableCell>
                  <TableCell>
                    <Chip label={job.openings} size="small" color="primary" />
                  </TableCell>
                  <TableCell>{job.applications}</TableCell>
                  <TableCell>{job.shortlisted}</TableCell>
                  <TableCell>{job.interviews}</TableCell>
                  <TableCell>
                    <StatusChip status={job.status} />
                  </TableCell>
                  <TableCell>
                    <Stack direction="row" alignItems="center" spacing={0.4}>
                      <FormControl size="small" sx={{ minWidth: 110 }}>
                        <Select
                          value={job.status}
                          onChange={(event) =>
                            onStatusChange?.(job.id, event.target.value)
                          }
                          aria-label={`Update status for ${job.title}`}
                        >
                          {["Open", "Paused", "Closed"].map((item) => (
                            <MenuItem key={item} value={item}>{item}</MenuItem>
                          ))}
                        </Select>
                      </FormControl>
                      <IconButton
                        size="small"
                        aria-label={`Edit ${job.title}`}
                        onClick={() => onEdit?.(job)}
                      >
                        <EditOutlinedIcon fontSize="small" />
                      </IconButton>
                      <IconButton
                        size="small"
                        color="error"
                        aria-label={`Delete ${job.title}`}
                        onClick={() => onDelete?.(job)}
                      >
                        <DeleteOutlineRoundedIcon fontSize="small" />
                      </IconButton>
                    </Stack>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
      </TableContainer>
      {pagination}
    </Box>
  );
}
