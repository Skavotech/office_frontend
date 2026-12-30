import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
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
import PersonAddAlt1RoundedIcon from "@mui/icons-material/PersonAddAlt1Rounded"
import PersonOutlineRoundedIcon from "@mui/icons-material/PersonOutlineRounded"
import WorkOutlineRoundedIcon from "@mui/icons-material/WorkOutlineRounded"
import SourceRoundedIcon from "@mui/icons-material/SourceRounded"
import AddRoundedIcon from "@mui/icons-material/AddRounded"


const inputSx = {
  "& .MuiOutlinedInput-root": {
    borderRadius: 2,
    backgroundColor: "#fff",
    transition: "all 0.2s ease",

    "&:hover": {
      borderColor: "#b8c2cc",
    },

    "&.Mui-focused": {
      boxShadow: "0 0 0 3px rgba(25, 118, 210, 0.08)",
    },
  },

  "& .MuiInputLabel-root": {
    fontSize: "13px",
  },

  "& .MuiInputBase-input": {
    fontSize: "13px",
  },
}


const SectionHeader = ({ icon, title, description }) => {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 1.4,
        mb: 2,
        p: 1.6,
        borderRadius: 2.5,
        backgroundColor: "#f7f9fc",
        border: "1px solid #edf0f4",
      }}
    >
      <Box
        sx={{
          width: 38,
          height: 38,
          minWidth: 38,
          borderRadius: 2,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#eaf3ff",
          color: "#1976d2",
        }}
      >
        {icon}
      </Box>

      <Box>
        <Typography
          sx={{
            fontSize: "14px",
            fontWeight: 700,
            color: "#1f2937",
            lineHeight: 1.4,
          }}
        >
          {title}
        </Typography>

        <Typography
          sx={{
            mt: 0.25,
            fontSize: "12px",
            color: "#6b7280",
          }}
        >
          {description}
        </Typography>
      </Box>
    </Box>
  )
}


const AddCandidateDialog = ({
  open,
  onClose,
  newCandidate,
  setNewCandidate,
  addCandidate,
  jobs = [],
  editing = false,
}) => {
  const handleChange = (field, value) => {
    setNewCandidate({
      ...newCandidate,
      [field]: value,
    })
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
          boxShadow: "0 24px 70px rgba(15, 23, 42, 0.16)",
        },
      }}
    >
      {/* Header */}
      <Box
        sx={{
          px: 3,
          py: 2.2,
          borderBottom: "1px solid #edf0f3",
          background:
            "linear-gradient(180deg, #ffffff 0%, #fafcfe 100%)",
        }}
      >
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="space-between"
          spacing={2}
        >
          <Stack
            direction="row"
            alignItems="center"
            spacing={1.5}
          >
            <Box
              sx={{
                width: 46,
                height: 46,
                borderRadius: 2.2,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: "#eaf3ff",
                color: "#1976d2",
              }}
            >
              <PersonAddAlt1RoundedIcon />
            </Box>

            <Box>
              <Typography
                sx={{
                  fontSize: "19px",
                  fontWeight: 700,
                  color: "#17202a",
                  lineHeight: 1.35,
                }}
              >
                {editing ? "Edit Candidate" : "Add Candidate"}
              </Typography>

              <Typography
                sx={{
                  mt: 0.35,
                  fontSize: "12px",
                  color: "#6b7280",
                }}
              >
                {editing ? "Update candidate details" : "Add a new candidate to your recruitment pipeline"}
              </Typography>
            </Box>
          </Stack>

          <IconButton
            onClick={onClose}
            size="small"
            sx={{
              width: 36,
              height: 36,
              border: "1px solid #e1e6eb",
              backgroundColor: "#fff",
              color: "#667085",

              "&:hover": {
                backgroundColor: "#f5f7f9",
                borderColor: "#d2d8df",
              },
            }}
          >
            <CloseRoundedIcon fontSize="small" />
          </IconButton>
        </Stack>
      </Box>

      {/* Content */}
      <DialogContent
        sx={{
          p: 3,
          backgroundColor: "#fff",
          maxHeight: "70vh",
          overflowY: "auto",

          "&::-webkit-scrollbar": {
            width: 6,
          },

          "&::-webkit-scrollbar-thumb": {
            backgroundColor: "#cfd6dd",
            borderRadius: 10,
          },
        }}
      >
        {/* Personal Information */}
        <Box sx={{ mb: 3 }}>
          <SectionHeader
            icon={<PersonOutlineRoundedIcon fontSize="small" />}
            title="Candidate Information"
            description="Enter the candidate's basic personal and contact details."
          />

          <Grid container spacing={2}>
            <Grid item xs={12}>
              <FormControl fullWidth sx={inputSx}>
                <InputLabel>Link to Job Opening</InputLabel>
                <Select
                  label="Link to Job Opening"
                  value={newCandidate.jobId || ""}
                  onChange={(event) =>
                    handleChange("jobId", event.target.value)
                  }
                >
                  <MenuItem value="">No linked job</MenuItem>
                  {jobs
                    .filter(
                      (job) =>
                        job.status === "Open" ||
                        String(job.id) === String(newCandidate.jobId)
                    )
                    .map((job) => (
                      <MenuItem key={job.id} value={job.id}>
                        {job.title} · {job.department}
                      </MenuItem>
                    ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                required
                label="Candidate Name"
                placeholder="Enter candidate name"
                value={newCandidate.name}
                onChange={(e) =>
                  handleChange("name", e.target.value)
                }
                sx={inputSx}
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Email"
                type="email"
                required
                placeholder="candidate@example.com"
                value={newCandidate.email}
                onChange={(e) =>
                  handleChange("email", e.target.value)
                }
                sx={inputSx}
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Phone"
                placeholder="Enter phone number"
                value={newCandidate.phone}
                onChange={(e) =>
                  handleChange("phone", e.target.value)
                }
                sx={inputSx}
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                required
                label="Position"
                placeholder="e.g. Frontend Developer"
                value={newCandidate.position}
                onChange={(e) =>
                  handleChange("position", e.target.value)
                }
                sx={inputSx}
              />
            </Grid>
          </Grid>
        </Box>

        {/* Professional Information */}
        <Box sx={{ mb: 3 }}>
          <SectionHeader
            icon={<WorkOutlineRoundedIcon fontSize="small" />}
            title="Professional Details"
            description="Specify the department, position and candidate experience."
          />

          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth sx={inputSx}>
                <InputLabel>Department</InputLabel>

                <Select
                  label="Department"
                  value={newCandidate.department}
                  onChange={(e) =>
                    handleChange(
                      "department",
                      e.target.value
                    )
                  }
                >
                  <MenuItem value="developer">
                    Development
                  </MenuItem>

                  <MenuItem value="tester">
                    QA
                  </MenuItem>

                  <MenuItem value="sales">
                    Sales
                  </MenuItem>

                  <MenuItem value="marketing">
                    Digital Marketing
                  </MenuItem>

                  <MenuItem value="designer">
                    Design
                  </MenuItem>
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Experience"
                placeholder="e.g. 2 Years"
                value={newCandidate.experience}
                onChange={(e) =>
                  handleChange(
                    "experience",
                    e.target.value
                  )
                }
                sx={inputSx}
              />
            </Grid>
          </Grid>
        </Box>

        {/* Candidate Source */}
        <Box>
          <SectionHeader
            icon={<SourceRoundedIcon fontSize="small" />}
            title="Candidate Source"
            description="Select where this candidate was sourced from."
          />

          <FormControl fullWidth sx={inputSx}>
            <InputLabel>Candidate Source</InputLabel>

            <Select
              label="Candidate Source"
              value={newCandidate.source}
              onChange={(e) =>
                handleChange(
                  "source",
                  e.target.value
                )
              }
            >
              <MenuItem value="LinkedIn">
                LinkedIn
              </MenuItem>

              <MenuItem value="Naukri">
                Naukri
              </MenuItem>

              <MenuItem value="Indeed">
                Indeed
              </MenuItem>

              <MenuItem value="Referral">
                Employee Referral
              </MenuItem>

              <MenuItem value="Website">
                Company Website
              </MenuItem>

              <MenuItem value="Other">
                Other
              </MenuItem>
            </Select>
          </FormControl>
        </Box>
      </DialogContent>

      {/* Footer */}
      <DialogActions
        sx={{
          px: 3,
          py: 2,
          borderTop: "1px solid #edf0f3",
          backgroundColor: "#fafbfc",
        }}
      >
        <Stack
          direction="row"
          justifyContent="flex-end"
          spacing={1.2}
          width="100%"
        >
          <Button
            variant="outlined"
            onClick={onClose}
            sx={{
              minWidth: 100,
              height: 40,
              textTransform: "none",
              fontSize: "13px",
              fontWeight: 600,
              borderRadius: 2,
              color: "#475467",
              borderColor: "#d6dce3",
              backgroundColor: "#fff",

              "&:hover": {
                backgroundColor: "#f8fafc",
                borderColor: "#b9c1ca",
              },
            }}
          >
            Cancel
          </Button>

          <Button
            variant="contained"
            startIcon={<AddRoundedIcon />}
            onClick={addCandidate}
            sx={{
              minWidth: 135,
              height: 40,
              textTransform: "none",
              fontSize: "13px",
              fontWeight: 600,
              borderRadius: 2,
              boxShadow: "none",

              "&:hover": {
                boxShadow: "none",
              },
            }}
          >
            {editing ? "Save Changes" : "Add Candidate"}
          </Button>
        </Stack>
      </DialogActions>
    </Dialog>
  )
}

export default AddCandidateDialog
