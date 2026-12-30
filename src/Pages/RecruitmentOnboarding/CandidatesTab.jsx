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
import SearchIcon from "@mui/icons-material/Search";
import FilterListIcon from "@mui/icons-material/FilterList";
import CloseIcon from "@mui/icons-material/Close";
import VisibilityIcon from "@mui/icons-material/Visibility";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";
import { useTablePagination } from "../../UILibrary/data-display/useTablePagination";

const tableSx = {
  minWidth: 1050,
  tableLayout: "fixed",
  "& .MuiTableHead-root": { backgroundColor: "#f8faf9" },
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
  "& .MuiTableHead-root .MuiTableCell-root:first-of-type": { px: 2.5 },
  "& .MuiTableBody-root .MuiTableCell-root": {
    px: 1.5,
    py: 1.6,
    borderBottom: "1px solid #f0f3f1",
    color: "#53645d",
    fontSize: 12,
  },
  "& .MuiTableBody-root .MuiTableCell-root:first-of-type": { px: 2.5 },
  "& .MuiTableBody-root .MuiTableRow-root": {
    transition: "background-color 0.2s ease",
    "&:hover": { backgroundColor: "#fbfdfc" },
    "&:last-child td": { borderBottom: 0 },
  },
};

const getInitials = (name = "") =>
  name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

const statusColor = {
  "Interview Scheduled": "info",
  Selected: "success",
  Screening: "warning",
  "Offer Sent": "info",
  Rejected: "error",
};

export default function CandidatesTab({
  candidates,
  search,
  setSearch,
  onCandidateClick,
  onEdit,
  onDelete,
}) {
  const [stage, setStage] = useState("");
  const [status, setStatus] = useState("");
  const [filterAnchor, setFilterAnchor] = useState(null);

  const stages = useMemo(
    () => Array.from(new Set(candidates.map((item) => item.stage).filter(Boolean))),
    [candidates]
  );
  const statuses = useMemo(
    () => Array.from(new Set(candidates.map((item) => item.status).filter(Boolean))),
    [candidates]
  );
  const filtered = useMemo(
    () =>
      candidates.filter((candidate) => {
        const query = search.toLowerCase();
        return (
          `${candidate.name} ${candidate.position} ${candidate.department}`
            .toLowerCase()
            .includes(query) &&
          (!stage || candidate.stage === stage) &&
          (!status || candidate.status === status)
        );
      }),
    [candidates, search, stage, status]
  );
  const activeFilterCount = [stage, status].filter(Boolean).length;
  const { visibleRows, pagination } = useTablePagination(filtered);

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
        <Box>
          <Typography sx={{ color: "#24362f", fontSize: 15, fontWeight: 700 }}>
            Candidate Management
          </Typography>
          <Typography sx={{ color: "#899791", fontSize: 11, mt: 0.35 }}>
            Manage candidates throughout the recruitment process
          </Typography>
        </Box>

        <Stack direction="row" spacing={1.1} alignItems="center" sx={{ flexWrap: "wrap" }}>
          <TextField
            size="small"
            placeholder="Search candidate..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            sx={{
              width: { xs: "100%", sm: 210 },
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
            invisible={!activeFilterCount}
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
          <Chip
            label={`${filtered.length} of ${candidates.length} candidates`}
            size="small"
            sx={{
              height: 30,
              borderRadius: "8px",
              backgroundColor: "#f1f7f4",
              border: "1px solid #dfece5",
              color: "#2d765c",
              fontSize: 10.5,
              fontWeight: 700,
            }}
          />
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
          <Typography sx={{ fontSize: 10.5, fontWeight: 700, color: "#708078", letterSpacing: "0.055em", textTransform: "uppercase", mb: 1.4 }}>
            Filter Candidates
          </Typography>
          <Stack spacing={1.6}>
            <FormControl fullWidth size="small">
              <InputLabel>Stage</InputLabel>
              <Select value={stage} label="Stage" onChange={(event) => setStage(event.target.value)}>
                <MenuItem value="">All Stages</MenuItem>
                {stages.map((item) => <MenuItem key={item} value={item}>{item}</MenuItem>)}
              </Select>
            </FormControl>
            <FormControl fullWidth size="small">
              <InputLabel>Status</InputLabel>
              <Select value={status} label="Status" onChange={(event) => setStatus(event.target.value)}>
                <MenuItem value="">All Status</MenuItem>
                {statuses.map((item) => <MenuItem key={item} value={item}>{item}</MenuItem>)}
              </Select>
            </FormControl>
          </Stack>
          <Divider sx={{ my: 1.6 }} />
          <Stack direction="row" justifyContent="space-between">
            <Button size="small" onClick={() => { setStage(""); setStatus(""); }} disabled={!activeFilterCount} sx={{ textTransform: "none", color: "#8a978f" }}>
              Clear
            </Button>
            <Button size="small" variant="contained" onClick={() => setFilterAnchor(null)} sx={{ textTransform: "none", backgroundColor: "#2d765c", boxShadow: "none" }}>
              Done
            </Button>
          </Stack>
        </Box>
      </Menu>

      <TableContainer sx={{ overflowX: "auto", "&::-webkit-scrollbar": { height: 6 }, "&::-webkit-scrollbar-thumb": { backgroundColor: "#dce5e0", borderRadius: 10 } }}>
        <Table sx={tableSx}>
          <TableHead>
            <TableRow>
              <TableCell>Candidate</TableCell>
              <TableCell>Position</TableCell>
              <TableCell>Experience</TableCell>
              <TableCell>Source</TableCell>
              <TableCell>Stage</TableCell>
              <TableCell>Interview</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filtered.length ? visibleRows.map((candidate) => (
              <TableRow key={candidate.id} hover>
                <TableCell>
                  <Stack direction="row" spacing={1.2} alignItems="center">
                    <Box sx={{ width: 34, height: 34, borderRadius: "10px", display: "flex", alignItems: "center", justifyContent: "center", background: "linear-gradient(135deg, #eaf6f0 0%, #dceee6 100%)", border: "1px solid #d5e8df", color: "#2d765c", fontWeight: 800, fontSize: 11 }}>
                      {getInitials(candidate.name)}
                    </Box>
                    <Box>
                      <Typography fontWeight={600}>{candidate.name}</Typography>
                      <Typography variant="caption" color="text.secondary">{candidate.email}</Typography>
                    </Box>
                  </Stack>
                </TableCell>
                <TableCell>{candidate.position}</TableCell>
                <TableCell>{candidate.experience}</TableCell>
                <TableCell>{candidate.source}</TableCell>
                <TableCell>{candidate.stage}</TableCell>
                <TableCell>{candidate.interviewDate}</TableCell>
                <TableCell><Chip label={candidate.status} size="small" color={statusColor[candidate.status] || "default"} variant="outlined" /></TableCell>
                <TableCell>
                  <IconButton size="small" onClick={() => onCandidateClick(candidate)}><VisibilityIcon fontSize="small" /></IconButton>
                  <IconButton
                    size="small"
                    aria-label={`Edit ${candidate.name}`}
                    onClick={() => onEdit?.(candidate)}
                    disabled={candidate.stage === "Hired"}
                  >
                    <EditOutlinedIcon fontSize="small" />
                  </IconButton>
                  <IconButton
                    size="small"
                    color="error"
                    aria-label={`Delete ${candidate.name}`}
                    onClick={() => onDelete?.(candidate)}
                    disabled={Boolean(candidate.onboardingId) || candidate.stage === "Hired"}
                    title={
                      candidate.onboardingId
                        ? "Candidates with onboarding records cannot be deleted"
                        : "Delete candidate"
                    }
                  >
                    <DeleteOutlineRoundedIcon fontSize="small" />
                  </IconButton>
                </TableCell>
              </TableRow>
            )) : (
              <TableRow>
                <TableCell colSpan={8} align="center"><Typography color="text.secondary" sx={{ py: 4 }}>No candidates found</Typography></TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
      {pagination}
    </Box>
  );
}
