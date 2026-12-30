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
import WorkOutlineRoundedIcon from "@mui/icons-material/WorkOutlineRounded"
import BadgeRoundedIcon from "@mui/icons-material/BadgeRounded"
import LocationOnRoundedIcon from "@mui/icons-material/LocationOnRounded"
import GroupsRoundedIcon from "@mui/icons-material/GroupsRounded"
import AddRoundedIcon from "@mui/icons-material/AddRounded"

const CreateJobDialog = ({
  open,
  onClose,
  newJob,
  setNewJob,
  onSave,
  editing = false,
}) => {
  const handleChange = (field, value) => {
    setNewJob({
      ...newJob,
      [field]: value,
    })
  }

  const handleCreateJob = () => {
    onSave?.()
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
      PaperProps={{
        sx: {
          borderRadius: 3,
          overflow: "hidden",
          boxShadow: "0 20px 60px rgba(0,0,0,0.12)",
        },
      }}
    >
      {/* Header */}
      <DialogTitle
        sx={{
          p: 0,
          background: "linear-gradient(135deg, #EAF7F1 0%, #F5FBF8 100%)",
          borderBottom: "1px solid #DDEBE4",
        }}
      >
        <Box
          sx={{
            px: 3,
            py: 2.5,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Stack direction="row" spacing={1.5} alignItems="center">
            <Box
              sx={{
                width: 46,
                height: 46,
                borderRadius: 2,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: "#DDF3E8",
                color: "#238B57",
              }}
            >
              <WorkOutlineRoundedIcon />
            </Box>

            <Box>
              <Typography
                sx={{
                  fontSize: 20,
                  fontWeight: 700,
                  color: "#18352A",
                }}
              >
                {editing ? "Edit Job Opening" : "Create Job Opening"}
              </Typography>

              <Typography
                sx={{
                  mt: 0.3,
                  fontSize: 13,
                  color: "#71827A",
                }}
              >
                {editing ? "Update the job opening details" : "Add a new position to your hiring pipeline"}
              </Typography>
            </Box>
          </Stack>

          <IconButton
            onClick={onClose}
            sx={{
              color: "#6F8178",
              "&:hover": {
                backgroundColor: "#E7F2EC",
                color: "#238B57",
              },
            }}
          >
            <CloseRoundedIcon />
          </IconButton>
        </Box>
      </DialogTitle>

      {/* Content */}
      <DialogContent sx={{ px: 3, py: 3 }}>
        <Stack spacing={3}>
          {/* Job Information */}
          <Box>
            <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 2 }}>
              <WorkOutlineRoundedIcon
                sx={{
                  fontSize: 19,
                  color: "#238B57",
                }}
              />

              <Typography
                sx={{
                  fontSize: 14,
                  fontWeight: 700,
                  color: "#29453A",
                }}
              >
                Job Information
              </Typography>
            </Stack>

            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField
                  label="Job Title"
                  fullWidth
                  required
                  value={newJob.title}
                  onChange={(e) =>
                    handleChange("title", e.target.value)
                  }
                  sx={{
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
                  }}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <FormControl fullWidth>
                  <InputLabel>Department</InputLabel>

                  <Select
                    label="Department"
                    value={newJob.department}
                    onChange={(e) =>
                      handleChange("department", e.target.value)
                    }
                    sx={{
                      borderRadius: 1.8,
                      backgroundColor: "#FCFEFD",
                      "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                        borderColor: "#238B57",
                      },
                    }}
                  >
                    <MenuItem value="developer">
                      Development
                    </MenuItem>

                    <MenuItem value="tester">QA</MenuItem>

                    <MenuItem value="sales">Sales</MenuItem>

                    <MenuItem value="marketing">
                      Digital Marketing
                    </MenuItem>

                    <MenuItem value="designer">Design</MenuItem>
                  </Select>
                </FormControl>
              </Grid>

              <Grid item xs={12} sm={6}>
                <FormControl fullWidth>
                  <InputLabel>Employment Type</InputLabel>

                  <Select
                    label="Employment Type"
                    value={newJob.type}
                    onChange={(e) =>
                      handleChange("type", e.target.value)
                    }
                    sx={{
                      borderRadius: 1.8,
                      backgroundColor: "#FCFEFD",
                      "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                        borderColor: "#238B57",
                      },
                    }}
                  >
                    <MenuItem value="Full Time">
                      Full Time
                    </MenuItem>

                    <MenuItem value="Part Time">
                      Part Time
                    </MenuItem>

                    <MenuItem value="Contract">
                      Contract
                    </MenuItem>

                    <MenuItem value="Internship">
                      Internship
                    </MenuItem>
                  </Select>
                </FormControl>
              </Grid>
            </Grid>
          </Box>

          {/* Workplace Details */}
          <Box>
            <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 2 }}>
              <LocationOnRoundedIcon
                sx={{
                  fontSize: 19,
                  color: "#238B57",
                }}
              />

              <Typography
                sx={{
                  fontSize: 14,
                  fontWeight: 700,
                  color: "#29453A",
                }}
              >
                Workplace Details
              </Typography>
            </Stack>

            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <FormControl fullWidth>
                  <InputLabel>Location</InputLabel>

                  <Select
                    label="Location"
                    value={newJob.location}
                    onChange={(e) =>
                      handleChange("location", e.target.value)
                    }
                    sx={{
                      borderRadius: 1.8,
                      backgroundColor: "#FCFEFD",
                      "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                        borderColor: "#238B57",
                      },
                    }}
                  >
                    <MenuItem value="On Site">
                      On Site
                    </MenuItem>

                    <MenuItem value="Hybrid">
                      Hybrid
                    </MenuItem>

                    <MenuItem value="Remote">
                      Remote
                    </MenuItem>
                  </Select>
                </FormControl>
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  label="Number of Openings"
                  type="number"
                  fullWidth
                  value={newJob.openings}
                  onChange={(e) =>
                    handleChange(
                      "openings",
                      Number(e.target.value)
                    )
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
                  sx={{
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
                  }}
                />
              </Grid>
            </Grid>
          </Box>

          {/* Hiring Preview */}
          <Box
            sx={{
              p: 2,
              borderRadius: 2,
              backgroundColor: "#F3FAF6",
              border: "1px solid #DCEDE3",
            }}
          >
            <Stack direction="row" spacing={1.5} alignItems="center">
              <Box
                sx={{
                  width: 38,
                  height: 38,
                  borderRadius: 1.5,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  backgroundColor: "#DDF3E8",
                  color: "#238B57",
                }}
              >
                <BadgeRoundedIcon fontSize="small" />
              </Box>

              <Box>
                <Typography
                  sx={{
                    fontSize: 12,
                    color: "#71827A",
                  }}
                >
                  Opening Preview
                </Typography>

                <Typography
                  sx={{
                    fontSize: 14,
                    fontWeight: 700,
                    color: "#29453A",
                  }}
                >
                  {newJob.title || "New Job Position"}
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
          py: 2,
          borderTop: "1px solid #E8EFEB",
          backgroundColor: "#FAFCFB",
          gap: 1,
        }}
      >
        <Button
          onClick={onClose}
          sx={{
            px: 2.5,
            borderRadius: 1.7,
            textTransform: "none",
            fontWeight: 600,
            color: "#60736A",
          }}
        >
          Cancel
        </Button>

        <Button
          variant="contained"
          startIcon={<AddRoundedIcon />}
          onClick={handleCreateJob}
          sx={{
            px: 2.5,
            borderRadius: 1.7,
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
          {editing ? "Save Changes" : "Create Job"}
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default CreateJobDialog
