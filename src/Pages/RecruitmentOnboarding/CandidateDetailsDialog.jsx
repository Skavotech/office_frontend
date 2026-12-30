import { useState } from "react";
import {
  Box,
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
  IconButton,
  LinearProgress,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import BusinessCenterIcon from "@mui/icons-material/BusinessCenter";
import CloseIcon from "@mui/icons-material/Close";
import EditIcon from "@mui/icons-material/Edit";
import EmailIcon from "@mui/icons-material/Email";
import EventAvailableIcon from "@mui/icons-material/EventAvailable";
import PeopleIcon from "@mui/icons-material/People";
import PersonSearchIcon from "@mui/icons-material/PersonSearch";
import PhoneIcon from "@mui/icons-material/Phone";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import SchoolIcon from "@mui/icons-material/School";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";

const statusColorMap = {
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

function CandidateAvatar({ name = "" }) {
  const initials = name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <Box
      sx={{
        width: 42,
        height: 42,
        borderRadius: "12px",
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
      {initials}
    </Box>
  );
}

function DetailItem({ icon, label, value }) {
  return (
    <Stack
      direction="row"
      spacing={1.2}
      alignItems="center"
      sx={{
        minHeight: 72,
        p: 1.4,
        borderRadius: 2,
        border: "1px solid #e7ece9",
        backgroundColor: "#ffffff",
        transition: "all 0.2s ease",
        "&:hover": {
          borderColor: "#d5e0da",
          transform: "translateY(-1px)",
          boxShadow: "0 6px 18px rgba(43, 67, 57, 0.07)",
        },
      }}
    >
      <Box
        sx={{
          width: 38,
          height: 38,
          flexShrink: 0,
          borderRadius: 1.8,
          backgroundColor: "#eef7f3",
          color: "#2f7e5d",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {icon}
      </Box>
      <Box>
        <Typography
          sx={{
            fontSize: 9,
            color: "#899791",
            textTransform: "uppercase",
            letterSpacing: 0.4,
            fontWeight: 600,
          }}
        >
          {label}
        </Typography>
        <Typography sx={{ mt: 0.35, fontSize: 12, color: "#293a35", fontWeight: 700 }}>
          {value || "-"}
        </Typography>
      </Box>
    </Stack>
  );
}

function StatusChip({ status }) {
  return (
    <Chip
      label={status}
      size="small"
      color={statusColorMap[status] || "default"}
      variant="outlined"
    />
  );
}

export default function CandidateDetailsDialog({
  candidate,
  open,
  onClose,
  onSave,
  onMoveToNextStage,
}) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(() => ({ ...candidate }));

  if (!candidate) return null;

  const updateDraft = (field, value) => {
    setDraft((current) => ({ ...current, [field]: value }));
  };

  const handleSave = async () => {
    if (!draft.name || !draft.email || !draft.position || !draft.department) return;
    const saved = await onSave(draft);
    if (saved) setEditing(false);
  };

  const progress =
    candidate.stage === "Screening"
      ? 20
      : candidate.stage === "Shortlisted"
      ? 40
      : candidate.stage === "Interview"
      ? 60
      : candidate.stage === "Selected"
      ? 80
      : candidate.stage === "Hired"
      ? 100
      : 0;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="md"
      PaperProps={{
        sx: {
          borderRadius: 3,
          overflow: "hidden",
          border: "1px solid #e5ebe7",
          boxShadow: "0 24px 70px rgba(36, 57, 49, 0.18)",
          backgroundColor: "#ffffff",
        },
      }}
    >
      <DialogTitle
        sx={{
          px: 3,
          py: 2.2,
          background: "linear-gradient(135deg, #f3faf7 0%, #ffffff 70%)",
          borderBottom: "1px solid #e7ece9",
        }}
      >
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Stack direction="row" spacing={1.5} alignItems="center">
            <Box
              sx={{
                p: 0.5,
                borderRadius: 2,
                backgroundColor: "#eaf7f0",
              }}
            >
              <CandidateAvatar name={candidate.name} />
            </Box>
            <Box>
              <Typography sx={{ fontSize: 18, fontWeight: 700, color: "#293a35" }}>
                {candidate.name}
              </Typography>
              <Typography sx={{ mt: 0.3, fontSize: 11, color: "#899791" }}>
                {candidate.position}
              </Typography>
            </Box>
          </Stack>
          <IconButton
            onClick={onClose}
            size="small"
            sx={{
              width: 34,
              height: 34,
              color: "#718079",
              border: "1px solid #e0e7e3",
              backgroundColor: "#ffffff",
              "&:hover": {
                backgroundColor: "#f3f6f4",
                borderColor: "#ccd7d1",
              },
            }}
          >
            <CloseIcon sx={{ fontSize: 18 }} />
          </IconButton>
        </Stack>
      </DialogTitle>

      <DialogContent sx={{ p: 0, backgroundColor: "#ffffff" }}>
        <Box
          sx={{
            mx: 3,
            mt: 2.5,
            p: 1.5,
            borderRadius: 2.5,
            border: "1px solid #e6ece8",
            backgroundColor: "#fbfdfc",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 2,
          }}
        >
          <Stack direction="row" spacing={1} alignItems="center">
            <EventAvailableIcon sx={{ fontSize: 18, color: "#2f7e5d" }} />
            <Box>
              <Typography sx={{ fontSize: 9.5, color: "#899791", textTransform: "uppercase", letterSpacing: 0.5, fontWeight: 600 }}>
                Candidate Profile
              </Typography>
              <Typography sx={{ mt: 0.2, fontSize: 12, color: "#35463f", fontWeight: 600 }}>
                {editing ? "Edit candidate information" : "Recruitment candidate information"}
              </Typography>
            </Box>
          </Stack>
          <StatusChip status={candidate.status} />
        </Box>

        <Box sx={{ px: 3, mt: 2.5 }}>
          <Typography sx={{ mb: 1.2, fontSize: 12, fontWeight: 700, color: "#293a35" }}>
            {editing ? "Edit Candidate" : "Candidate Information"}
          </Typography>
          {editing ? (
            <Grid container spacing={2}>
              {[
                ["name", "Name"],
                ["email", "Email"],
                ["phone", "Phone"],
                ["position", "Position"],
                ["department", "Department"],
                ["experience", "Experience"],
                ["source", "Source"],
              ].map(([field, label]) => (
                <Grid item xs={12} md={6} key={field}>
                  <TextField
                    fullWidth
                    size="small"
                    label={label}
                    value={draft[field] || ""}
                    onChange={(event) => updateDraft(field, event.target.value)}
                  />
                </Grid>
              ))}
            </Grid>
          ) : (
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <DetailItem icon={<EmailIcon />} label="Email" value={candidate.email} />
              </Grid>
              <Grid item xs={12} md={6}>
                <DetailItem icon={<PhoneIcon />} label="Phone" value={candidate.phone} />
              </Grid>
              <Grid item xs={12} md={6}>
                <DetailItem icon={<BusinessCenterIcon />} label="Position" value={candidate.position} />
              </Grid>
              <Grid item xs={12} md={6}>
                <DetailItem icon={<PeopleIcon />} label="Department" value={candidate.department} />
              </Grid>
              <Grid item xs={12} md={6}>
                <DetailItem icon={<SchoolIcon />} label="Experience" value={candidate.experience} />
              </Grid>
              <Grid item xs={12} md={6}>
                <DetailItem icon={<PersonSearchIcon />} label="Source" value={candidate.source} />
              </Grid>
            </Grid>
          )}
        </Box>

        {!editing && <Box sx={{ mx: 3, mt: 2.8, mb: 2.5, pt: 2.3, borderTop: "1px solid #e7ece9" }}>
          <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1.5 }}>
            <Box sx={{ width: 30, height: 30, borderRadius: 1.5, display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: "#eef7f3", color: "#2f7e5d" }}>
              <TrendingUpIcon sx={{ fontSize: 17 }} />
            </Box>
            <Box>
              <Typography sx={{ fontSize: 13, fontWeight: 700, color: "#293a35" }}>
                Recruitment Status
              </Typography>
              <Typography sx={{ fontSize: 9.5, color: "#899791", mt: 0.2 }}>
                Current progress through the hiring process
              </Typography>
            </Box>
          </Stack>

          <Stack direction="row" spacing={1} flexWrap="wrap">
            <StatusChip status={candidate.status} />
            <Chip label={`Score: ${candidate.score}%`} size="small" variant="outlined" />
            <Chip label={`Stage: ${candidate.stage}`} size="small" variant="outlined" />
          </Stack>

          <Box sx={{ mt: 2.5 }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Typography sx={{ fontSize: 11, fontWeight: 700, color: "#35463f" }}>
                Candidate Progress
              </Typography>
              <Typography sx={{ fontSize: 11, fontWeight: 700, color: "#2f7e5d" }}>
                {progress}%
              </Typography>
            </Stack>
            <LinearProgress
              variant="determinate"
              value={progress}
              sx={{
                mt: 1,
                height: 8,
                borderRadius: 8,
                backgroundColor: "#eaf1ed",
                "& .MuiLinearProgress-bar": {
                  borderRadius: 8,
                  backgroundColor: "#2f7e5d",
                },
              }}
            />
          </Box>
        </Box>}
      </DialogContent>

      <DialogActions sx={{ px: 3, py: 1.8, borderTop: "1px solid #e7ece9", backgroundColor: "#ffffff", gap: 1 }}>
        {editing ? (
          <>
            <Button onClick={() => { setDraft({ ...candidate }); setEditing(false); }} sx={{ borderRadius: 1.5, textTransform: "none", fontWeight: 600, color: "#60736a" }}>
              Cancel
            </Button>
            <Button variant="contained" onClick={handleSave} disabled={!draft.name || !draft.email || !draft.position || !draft.department} sx={{ borderRadius: 1.5, textTransform: "none", fontWeight: 700, backgroundColor: "#2f7e5d" }}>
              Save Changes
            </Button>
          </>
        ) : (
          <>
            <Button onClick={() => setEditing(true)} startIcon={<EditIcon />} sx={{ borderRadius: 1.5, textTransform: "none", fontWeight: 600, color: "#60736a" }}>
              Edit Candidate
            </Button>
            <Button
              variant="contained"
              startIcon={<PlayArrowIcon />}
              onClick={() => onMoveToNextStage(candidate)}
              disabled={["Rejected", "Selected", "Hired"].includes(candidate.stage)}
              sx={{ borderRadius: 1.5, textTransform: "none", fontWeight: 700, backgroundColor: "#2f7e5d", boxShadow: "0 5px 14px rgba(47, 126, 93, 0.22)", "&:hover": { backgroundColor: "#286b4f" } }}
            >
              {candidate.stage === "Interview" ? "Select Candidate" : "Move To Next Stage"}
            </Button>
          </>
        )}
      </DialogActions>
    </Dialog>
  );
}
