import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  Grid,
  IconButton,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography,
} from "@mui/material"

import CloseRoundedIcon from "@mui/icons-material/CloseRounded"
import EventAvailableRoundedIcon from "@mui/icons-material/EventAvailableRounded"
import PersonOutlineRoundedIcon from "@mui/icons-material/PersonOutlineRounded"
import WorkOutlineRoundedIcon from "@mui/icons-material/WorkOutlineRounded"
import GroupsRoundedIcon from "@mui/icons-material/GroupsRounded"
import CalendarMonthRoundedIcon from "@mui/icons-material/CalendarMonthRounded"
import AccessTimeRoundedIcon from "@mui/icons-material/AccessTimeRounded"
import VideoCallRoundedIcon from "@mui/icons-material/VideoCallRounded"
import ScheduleRoundedIcon from "@mui/icons-material/ScheduleRounded"

const ScheduleInterviewDialog = ({
  open,
  onClose,
  newInterview,
  setNewInterview,
  candidates = [],
  onSave,
}) => {
  const handleChange = (field, value) => {
    setNewInterview({
      ...newInterview,
      [field]: value,
    })
  }

  const handleScheduleInterview = () => {
    onSave?.()
  }
  const selectedCandidate = candidates.find(
    (candidate) => String(candidate.id) === String(newInterview.candidateId)
  )

  const inputSx = {
    "& .MuiOutlinedInput-root": {
      borderRadius: 1.8,
      backgroundColor: "#FCFEFD",
      "&:hover fieldset": {
        borderColor: "#72B994",
      },
      "&.Mui-focused fieldset": {
        borderColor: "#238B57",
      },
    },
    "& .MuiInputLabel-root.Mui-focused": {
      color: "#238B57",
    },
  }

  const selectSx = {
    borderRadius: 1.8,
    backgroundColor: "#FCFEFD",
    "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
      borderColor: "#238B57",
    },
  }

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
      {/* Header */}
      <DialogTitle
        sx={{
          p: 0,
          background: "linear-gradient(135deg, #f3faf7 0%, #ffffff 70%)",
        }}
      >
        <Box
          sx={{
            px: 3,
            py: 2.2,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Box>
              <Typography
                sx={{
                  fontSize: 18,
                  fontWeight: 700,
                  color: "#293a35",
                  letterSpacing: "-0.2px",
                }}
              >
                Schedule Interview
              </Typography>

              <Typography
                sx={{
                  mt: 0.4,
                  fontSize: 11,
                  color: "#899791",
                }}
              >
                Schedule and organize the candidate interview
              </Typography>
          </Box>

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
            <CloseRoundedIcon sx={{ fontSize: 18 }} />
          </IconButton>
        </Box>
      </DialogTitle>

      {/* Content */}
      <DialogContent sx={{ p: 0, backgroundColor: "#ffffff" }}>
        <Stack
          spacing={2.8}
          sx={{
            px: 3,
            py: 2.5,
            "& > .MuiBox-root:not(:last-child)": {
              pb: 2.4,
              borderBottom: "1px solid #e7ece9",
            },
          }}
        >
          {/* Candidate Information */}
          <Box>
            <Stack
              direction="row"
              spacing={1}
              alignItems="center"
              sx={{ mb: 1.5 }}
            >
              <PersonOutlineRoundedIcon
                sx={{
                  fontSize: 19,
                  color: "#238B57",
                }}
              />

              <Typography
                sx={{
                  fontSize: 12,
                  fontWeight: 700,
                  color: "#293a35",
                }}
              >
                Candidate Information
              </Typography>
            </Stack>

            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <FormControl fullWidth>
                  <InputLabel>Candidate</InputLabel>
                  <Select
                    label="Candidate"
                    value={newInterview.candidateId || ""}
                    onChange={(event) =>
                      handleChange("candidateId", event.target.value)
                    }
                    sx={selectSx}
                  >
                    {candidates
                      .filter((candidate) => candidate.stage !== "Hired" && candidate.stage !== "Rejected")
                      .map((candidate) => (
                        <MenuItem key={candidate.id} value={candidate.id}>
                          {candidate.name} · {candidate.position}
                        </MenuItem>
                      ))}
                  </Select>
                </FormControl>
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Position"
                  value={selectedCandidate?.position || ""}
                  InputProps={{
                    readOnly: true,
                    startAdornment: (
                      <WorkOutlineRoundedIcon
                        sx={{
                          mr: 1,
                          fontSize: 20,
                          color: "#8AA096",
                        }}
                      />
                    ),
                  }}
                  sx={inputSx}
                />
              </Grid>
            </Grid>
          </Box>

          {/* Interview Details */}
          <Box>
            <Stack
              direction="row"
              spacing={1}
              alignItems="center"
              sx={{ mb: 1.5 }}
            >
              <GroupsRoundedIcon
                sx={{
                  fontSize: 19,
                  color: "#238B57",
                }}
              />

              <Typography
                sx={{
                  fontSize: 12,
                  fontWeight: 700,
                  color: "#293a35",
                }}
              >
                Interview Details
              </Typography>
            </Stack>

            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <FormControl fullWidth>
                  <InputLabel>Interview Round</InputLabel>

                  <Select
                    label="Interview Round"
                    value={newInterview.round}
                    onChange={(e) =>
                      handleChange("round", e.target.value)
                    }
                    sx={selectSx}
                  >
                    <MenuItem value="Screening">
                      Screening
                    </MenuItem>

                    <MenuItem value="Technical Round">
                      Technical Round
                    </MenuItem>

                    <MenuItem value="Manager Round">
                      Manager Round
                    </MenuItem>

                    <MenuItem value="HR Round">
                      HR Round
                    </MenuItem>

                    <MenuItem value="Final Round">
                      Final Round
                    </MenuItem>
                  </Select>
                </FormControl>
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Interviewer"
                  value={newInterview.interviewer}
                  onChange={(e) =>
                    handleChange("interviewer", e.target.value)
                  }
                  InputProps={{
                    startAdornment: (
                      <GroupsRoundedIcon
                        sx={{
                          mr: 1,
                          fontSize: 20,
                          color: "#8AA096",
                        }}
                      />
                    ),
                  }}
                  sx={inputSx}
                />
              </Grid>
            </Grid>
          </Box>

          {/* Schedule */}
          <Box>
            <Stack
              direction="row"
              spacing={1}
              alignItems="center"
              sx={{ mb: 1.5 }}
            >
              <ScheduleRoundedIcon
                sx={{
                  fontSize: 19,
                  color: "#238B57",
                }}
              />

              <Typography
                sx={{
                  fontSize: 12,
                  fontWeight: 700,
                  color: "#293a35",
                }}
              >
                Interview Schedule
              </Typography>
            </Stack>

            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Interview Date"
                  type="date"
                  InputLabelProps={{
                    shrink: true,
                  }}
                  value={newInterview.date}
                  onChange={(e) =>
                    handleChange("date", e.target.value)
                  }
                  InputProps={{
                    startAdornment: (
                      <CalendarMonthRoundedIcon
                        sx={{
                          mr: 1,
                          fontSize: 20,
                          color: "#8AA096",
                        }}
                      />
                    ),
                  }}
                  sx={inputSx}
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Interview Time"
                  type="time"
                  InputLabelProps={{
                    shrink: true,
                  }}
                  value={newInterview.time}
                  onChange={(e) =>
                    handleChange("time", e.target.value)
                  }
                  InputProps={{
                    startAdornment: (
                      <AccessTimeRoundedIcon
                        sx={{
                          mr: 1,
                          fontSize: 20,
                          color: "#8AA096",
                        }}
                      />
                    ),
                  }}
                  sx={inputSx}
                />
              </Grid>
            </Grid>
          </Box>

          {/* Interview Mode */}
          <Box>
            <Stack
              direction="row"
              spacing={1}
              alignItems="center"
              sx={{ mb: 1.5 }}
            >
              <VideoCallRoundedIcon
                sx={{
                  fontSize: 19,
                  color: "#238B57",
                }}
              />

              <Typography
                sx={{
                  fontSize: 12,
                  fontWeight: 700,
                  color: "#293a35",
                }}
              >
                Interview Mode
              </Typography>
            </Stack>

            <FormControl fullWidth>
              <InputLabel>Interview Mode</InputLabel>

              <Select
                label="Interview Mode"
                value={newInterview.mode}
                onChange={(e) =>
                  handleChange("mode", e.target.value)
                }
                sx={selectSx}
              >
                <MenuItem value="Google Meet">
                  Google Meet
                </MenuItem>

                <MenuItem value="Office">
                  Office
                </MenuItem>

                <MenuItem value="Phone">
                  Phone
                </MenuItem>
              </Select>
            </FormControl>
          </Box>

          {/* Preview */}
          <Box
            sx={{
              p: 2,
              borderRadius: 2,
              backgroundColor: "#fbfdfc",
              border: "1px solid #e6ece8",
            }}
          >
            <Stack direction="row" spacing={1.5} alignItems="center">
              <Box
                sx={{
                  width: 40,
                  height: 40,
                  borderRadius: 1.5,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  backgroundColor: "#DDF3E8",
                  color: "#238B57",
                }}
              >
                <EventAvailableRoundedIcon fontSize="small" />
              </Box>

              <Box>
                <Typography
                  sx={{
                    fontSize: 12,
                    color: "#71827A",
                  }}
                >
                  Interview Preview
                </Typography>

                <Typography
                  sx={{
                    fontSize: 14,
                    fontWeight: 700,
                    color: "#29453A",
                  }}
                >
                  {selectedCandidate?.name || "Candidate"}{" "}
                  {newInterview.date
                    ? `• ${newInterview.date}`
                    : ""}
                </Typography>
              </Box>
            </Stack>
          </Box>
        </Stack>
      </DialogContent>

      {/* Footer */}
      <DialogActions
        sx={{
          px: 3,
          py: 1.8,
          borderTop: "1px solid #e7ece9",
          backgroundColor: "#ffffff",
          gap: 1,
        }}
      >
        <Button
          onClick={onClose}
          sx={{
            px: 2.5,
            borderRadius: 1.5,
            textTransform: "none",
            fontWeight: 600,
            color: "#60736a",
          }}
        >
          Cancel
        </Button>

        <Button
          variant="contained"
          startIcon={<ScheduleRoundedIcon />}
          onClick={handleScheduleInterview}
          disabled={
            !newInterview.candidateId ||
            !newInterview.interviewer ||
            !newInterview.date ||
            !newInterview.time
          }
          sx={{
            px: 2.5,
            borderRadius: 1.5,
            textTransform: "none",
            fontWeight: 700,
            backgroundColor: "#238B57",
            boxShadow: "0 5px 14px rgba(35, 139, 87, 0.22)",
            "&:hover": {
              backgroundColor: "#1C7549",
              boxShadow: "0 7px 18px rgba(35, 139, 87, 0.28)",
            },
          }}
        >
          Schedule Interview
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default ScheduleInterviewDialog