import { useMemo, useState } from "react";
import {
  Badge,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  FormControl,
  Grid,
  IconButton,
  InputAdornment,
  InputLabel,
  Menu,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import AddIcon from "@mui/icons-material/Add";
import BusinessCenterIcon from "@mui/icons-material/BusinessCenter";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import CloseIcon from "@mui/icons-material/Close";
import EventAvailableOutlinedIcon from "@mui/icons-material/EventAvailableOutlined";
import FilterListIcon from "@mui/icons-material/FilterList";
import PersonSearchIcon from "@mui/icons-material/PersonSearch";
import SearchIcon from "@mui/icons-material/Search";

const statusColorMap = {
  Open: "success",
  Selected: "success",
  Completed: "success",
  Scheduled: "info",
  "Interview Scheduled": "info",
  Interview: "info",
  Screening: "warning",
  "In Progress": "warning",
  Rejected: "error",
  Pending: "warning",
};

function StatusChip({ status }) {
  return (
    <Chip
      label={status}
      size="small"
      color={statusColorMap[status] || "default"}
      variant="outlined"
      sx={{ fontWeight: 700, fontSize: 10.5 }}
    />
  );
}

function InfoRow({ icon, label, value }) {
  return (
    <Stack
      direction="row"
      spacing={1.1}
      alignItems="center"
      sx={{
        width: "100%",
        boxSizing: "border-box",
      }}
    >
      <Box
        sx={{
          width: 28,
          height: 28,
          borderRadius: 1.5,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#eef7f3",
          color: "#2f7e5d",
          flexShrink: 0,
        }}
      >
        {icon}
      </Box>
      <Box sx={{ minWidth: 0 }}>
        <Typography
          sx={{
            color: "#899791",
            fontSize: 9,
            textTransform: "uppercase",
            letterSpacing: 0.35,
            fontWeight: 700,
          }}
        >
          {label}
        </Typography>
        <Typography
          sx={{
            mt: 0.15,
            color: "#35463f",
            fontSize: 12,
            fontWeight: 600,
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {value || "-"}
        </Typography>
      </Box>
    </Stack>
  );
}

export default function InterviewsTab({ interviews, onSchedule, onStatusChange }) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [round, setRound] = useState("");
  const [filterAnchor, setFilterAnchor] = useState(null);

  const statuses = useMemo(
    () => Array.from(new Set(interviews.map((item) => item.status).filter(Boolean))),
    [interviews]
  );
  const rounds = useMemo(
    () => Array.from(new Set(interviews.map((item) => item.round).filter(Boolean))),
    [interviews]
  );
  const filteredInterviews = useMemo(() => {
    const query = search.toLowerCase();
    return interviews.filter((interview) => {
      const matchesSearch = `${interview.candidate} ${interview.position} ${interview.interviewer} ${interview.round}`
        .toLowerCase()
        .includes(query);
      return (
        matchesSearch &&
        (!status || interview.status === status) &&
        (!round || interview.round === round)
      );
    });
  }, [interviews, search, status, round]);
  const activeFilterCount = [status, round].filter(Boolean).length;

  const clearFilters = () => {
    setStatus("");
    setRound("");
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
            <EventAvailableOutlinedIcon sx={{ fontSize: 21 }} />
          </Box>
          <Box>
            <Typography sx={{ color: "#24362f", fontSize: 15, fontWeight: 700 }}>
              Interview Schedule
            </Typography>
            <Typography sx={{ color: "#899791", fontSize: 11, mt: 0.35 }}>
              Plan and manage upcoming candidate interviews
            </Typography>
          </Box>
        </Stack>

        <Stack
          direction="row"
          spacing={1}
          alignItems="center"
          sx={{ flexWrap: "wrap", justifyContent: "flex-end" }}
        >
          <TextField
            size="small"
            placeholder="Search interviews..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            sx={{
              width: { xs: "100%", sm: 205 },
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
          <Button
            size="small"
            variant="contained"
            startIcon={<AddIcon sx={{ fontSize: 17 }} />}
            onClick={onSchedule}
            sx={{
              height: 40,
              borderRadius: 2,
              textTransform: "none",
              fontWeight: 700,
              backgroundColor: "#2f7e5d",
              boxShadow: "0 5px 14px rgba(47, 126, 93, 0.2)",
              "&:hover": { backgroundColor: "#286b4f" },
            }}
          >
            Schedule
          </Button>
          <Chip
            label={`${filteredInterviews.length} of ${interviews.length}`}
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
            Filter Interviews
          </Typography>
          <Stack spacing={1.6}>
            <FormControl fullWidth size="small">
              <InputLabel>Status</InputLabel>
              <Select value={status} label="Status" onChange={(event) => setStatus(event.target.value)}>
                <MenuItem value="">All Statuses</MenuItem>
                {statuses.map((item) => <MenuItem key={item} value={item}>{item}</MenuItem>)}
              </Select>
            </FormControl>
            <FormControl fullWidth size="small">
              <InputLabel>Round</InputLabel>
              <Select value={round} label="Round" onChange={(event) => setRound(event.target.value)}>
                <MenuItem value="">All Rounds</MenuItem>
                {rounds.map((item) => <MenuItem key={item} value={item}>{item}</MenuItem>)}
              </Select>
            </FormControl>
          </Stack>
          <Divider sx={{ my: 1.6 }} />
          <Stack direction="row" justifyContent="space-between">
            <Button size="small" onClick={clearFilters} disabled={!activeFilterCount} sx={{ textTransform: "none", color: "#8a978f" }}>
              Clear
            </Button>
            <Button size="small" variant="contained" onClick={() => setFilterAnchor(null)} sx={{ textTransform: "none", backgroundColor: "#2d765c", boxShadow: "none" }}>
              Done
            </Button>
          </Stack>
        </Box>
      </Menu>

      <Box sx={{ px: { xs: 2, md: 2.5 }, py: 2.5 }}>
        <Grid container spacing={2.5}>
          {filteredInterviews.length ? filteredInterviews.map((interview) => (
            <Grid item xs={12} sm={6} lg={4} key={interview.id}>
              <Card
                sx={{
                  height: "100%",
                  border: "1px solid #e5ece8",
                  borderRadius: 3,
                  boxShadow: "0 4px 18px rgba(42, 67, 56, 0.04)",
                  transition: "all 0.2s ease",
                  "&:hover": {
                    borderColor: "#cfe2d8",
                    transform: "translateY(-3px)",
                    boxShadow: "0 12px 28px rgba(42, 67, 56, 0.09)",
                  },
                }}
              >
                <CardContent sx={{ p: 2.75, "&:last-child": { pb: 2.75 } }}>
                  <Stack direction="row" justifyContent="space-between" alignItems="flex-start" spacing={1.5}>
                    <Box
                      sx={{
                        width: 48,
                        height: 48,
                        borderRadius: "14px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        background: "linear-gradient(135deg, #eaf6f0 0%, #dceee6 100%)",
                        border: "1px solid #d5e8df",
                        color: "#2d765c",
                        fontWeight: 800,
                        fontSize: 13,
                      }}
                    >
                      {interview.candidate.split(" ").map((name) => name[0]).join("").slice(0, 2).toUpperCase()}
                    </Box>
                    <Box sx={{ minWidth: 0, flex: 1, pt: 0.25 }}>
                      <Typography
                        title={interview.candidate}
                        sx={{
                          color: "#293a35",
                          fontSize: 15,
                          fontWeight: 700,
                          lineHeight: 1.35,
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {interview.candidate}
                      </Typography>
                      <Typography
                        title={interview.position}
                        sx={{
                          mt: 0.45,
                          color: "#899791",
                          fontSize: 12,
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {interview.position}
                      </Typography>
                    </Box>
                    <StatusChip status={interview.status} />
                  </Stack>
                  <Divider sx={{ my: 2.25 }} />
                  <Grid container columnSpacing={2} rowSpacing={2.25}>
                    <Grid item xs={12} sm={6}>
                      <InfoRow icon={<BusinessCenterIcon sx={{ fontSize: 17 }} />} label="Interview Round" value={interview.round} />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <InfoRow icon={<PersonSearchIcon sx={{ fontSize: 17 }} />} label="Interviewer" value={interview.interviewer} />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <InfoRow icon={<CalendarMonthIcon sx={{ fontSize: 17 }} />} label="Date" value={interview.date} />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <InfoRow icon={<AccessTimeIcon sx={{ fontSize: 17 }} />} label="Time" value={interview.time} />
                    </Grid>
                  </Grid>
                  <FormControl fullWidth size="small" sx={{ mt: 2.5 }}>
                    <InputLabel>Interview status</InputLabel>
                    <Select
                      label="Interview status"
                      value={interview.status}
                      onChange={(event) =>
                        onStatusChange?.(interview.id, event.target.value)
                      }
                    >
                      {["Scheduled", "Completed", "Cancelled"].map((item) => (
                        <MenuItem key={item} value={item}>{item}</MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </CardContent>
              </Card>
            </Grid>
          )) : (
            <Grid item xs={12}>
              <Box sx={{ py: 7, textAlign: "center", color: "#899791" }}>
                <EventAvailableOutlinedIcon sx={{ fontSize: 34, color: "#b8cbc0", mb: 1 }} />
                <Typography sx={{ fontSize: 13, fontWeight: 600 }}>No interviews found</Typography>
                <Typography sx={{ mt: 0.4, fontSize: 11 }}>Try changing your search or filters.</Typography>
              </Box>
            </Grid>
          )}
        </Grid>
      </Box>
    </Box>
  );
}
