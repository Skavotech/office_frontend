import React from "react"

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
import SaveRoundedIcon from "@mui/icons-material/SaveRounded"
import AddRoundedIcon from "@mui/icons-material/AddRounded"
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined"
import EventNoteRoundedIcon from "@mui/icons-material/EventNoteRounded"
import SettingsRoundedIcon from "@mui/icons-material/SettingsRounded"
import PaymentsRoundedIcon from "@mui/icons-material/PaymentsRounded"
import AutorenewRoundedIcon from "@mui/icons-material/AutorenewRounded"

import { useDispatch, useSelector } from "react-redux"
import {
  createLeaveType,
  getLeaveTypes,
  updateLeaveType,
} from "../../../redux/slices/leaveSlice"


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


const SectionHeader = ({
  icon,
  title,
  description,
}) => {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "flex-start",
        gap: 1.5,
        p: 1.8,
        mb: 2,
        borderRadius: 2.5,
        backgroundColor: "#f7f9fb",
        border: "1px solid #edf0f3",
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
          backgroundColor: "#e8f3ef",
          color: "#2f7e5d",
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
            mt: 0.35,
            fontSize: "12px",
            color: "#6b7280",
            lineHeight: 1.5,
          }}
        >
          {description}
        </Typography>
      </Box>
    </Box>
  )
}


const LeaveTypeConfigDialog = ({
  open,
  onClose,
  editingLeaveType,
  setEditingLeaveType,
}) => {
  const dispatch = useDispatch()

  const {
    configLoading,
    error,
  } = useSelector((state) => state.leave)

  const handleChange = (field, value) => {
    setEditingLeaveType({
      ...editingLeaveType,
      [field]: value,
    })
  }


  const handleSave = async () => {
    if (!editingLeaveType) return

    const payload = {
      name: editingLeaveType.name?.trim(),
      code: editingLeaveType.code?.trim().toUpperCase(),
      annualLimit: Number(editingLeaveType.annualLimit) || 0,
      maxConsecutiveDays:
        Number(editingLeaveType.maxConsecutiveDays) || 0,
      minimumNoticeDays:
        Number(editingLeaveType.minimumNoticeDays) || 0,
      carryForwardLimit:
        Number(editingLeaveType.carryForwardLimit) || 0,
      paid: Boolean(editingLeaveType.paid),
      carryForward: Boolean(editingLeaveType.carryForward),
      status: editingLeaveType.status || "ACTIVE",
    }

    try {
      if (editingLeaveType.id) {
        await dispatch(
          updateLeaveType({
            id: editingLeaveType.id,
            data: payload,
          })
        ).unwrap()
        await dispatch(getLeaveTypes()).unwrap()
      } else {
        await dispatch(
          createLeaveType(payload)
        ).unwrap()
        await dispatch(getLeaveTypes()).unwrap()
      }

      onClose()
    } catch (err) {
      // Redux already stores the error.
      // Keep dialog open so the user can correct the form.
    }
  }


  return (
    <Dialog
      open={open}
      onClose={configLoading ? undefined : onClose}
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
                width: 44,
                height: 44,
                borderRadius: 2.2,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: "#eaf3ff",
                color: "#2f7e5d",
              }}
            >
              <EventNoteRoundedIcon />
            </Box>

            <Box>
              <Typography
                sx={{
                  fontSize: "18px",
                  fontWeight: 700,
                  color: "#17202a",
                  lineHeight: 1.35,
                }}
              >
                {editingLeaveType?.id
                  ? "Edit Leave Type"
                  : "Add Leave Type"}
              </Typography>

              <Typography
                sx={{
                  mt: 0.35,
                  fontSize: "12px",
                  color: "#6b7280",
                }}
              >
                {editingLeaveType?.id
                  ? "Update leave policy and configuration"
                  : "Create and configure a new leave policy"}
              </Typography>
            </Box>
          </Stack>

          <IconButton
            onClick={onClose}
            disabled={configLoading}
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
      {editingLeaveType && (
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
          {/* Redux Error */}
          {error && (
            <Box
              sx={{
                mb: 2.5,
                px: 2,
                py: 1.5,
                borderRadius: 2,
                backgroundColor: "#fff5f4",
                border: "1px solid #f1d2cf",
              }}
            >
              <Typography
                sx={{
                  fontSize: "12px",
                  color: "#c94d47",
                  fontWeight: 600,
                }}
              >
                {error}
              </Typography>
            </Box>
          )}


          {/* Basic Information */}
          <Box sx={{ mb: 3 }}>
            <SectionHeader
              icon={<InfoOutlinedIcon fontSize="small" />}
              title="Basic Information"
              description="Define the basic identity of this leave type."
            />

            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Leave Type"
                  value={editingLeaveType.name || ""}
                  onChange={(e) =>
                    handleChange("name", e.target.value)
                  }
                  placeholder="e.g. Casual Leave"
                  sx={inputSx}
                  disabled={configLoading}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Code"
                  value={editingLeaveType.code || ""}
                  onChange={(e) =>
                    handleChange(
                      "code",
                      e.target.value.toUpperCase()
                    )
                  }
                  placeholder="e.g. CL"
                  sx={inputSx}
                  disabled={configLoading}
                />
              </Grid>
            </Grid>
          </Box>


          {/* Leave Policy */}
          <Box sx={{ mb: 3 }}>
            <SectionHeader
              icon={<AutorenewRoundedIcon fontSize="small" />}
              title="Leave Policy"
              description="Configure leave limits, notice requirements and carry-forward rules."
            />

            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  type="number"
                  label="Annual Leave Limit"
                  value={editingLeaveType.annualLimit ?? ""}
                  onChange={(e) =>
                    handleChange(
                      "annualLimit",
                      Number(e.target.value)
                    )
                  }
                  InputProps={{
                    endAdornment: (
                      <Typography
                        sx={{
                          fontSize: "12px",
                          color: "#8a94a3",
                          mr: 1,
                        }}
                      >
                        days
                      </Typography>
                    ),
                  }}
                  sx={inputSx}
                  disabled={configLoading}
                  inputProps={{ min: 0 }}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  type="number"
                  label="Maximum Consecutive Days"
                  value={
                    editingLeaveType.maxConsecutiveDays ?? ""
                  }
                  onChange={(e) =>
                    handleChange(
                      "maxConsecutiveDays",
                      Number(e.target.value)
                    )
                  }
                  InputProps={{
                    endAdornment: (
                      <Typography
                        sx={{
                          fontSize: "12px",
                          color: "#8a94a3",
                          mr: 1,
                        }}
                      >
                        days
                      </Typography>
                    ),
                  }}
                  sx={inputSx}
                  disabled={configLoading}
                  inputProps={{ min: 0 }}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  type="number"
                  label="Minimum Notice Days"
                  value={
                    editingLeaveType.minimumNoticeDays ?? ""
                  }
                  onChange={(e) =>
                    handleChange(
                      "minimumNoticeDays",
                      Number(e.target.value)
                    )
                  }
                  InputProps={{
                    endAdornment: (
                      <Typography
                        sx={{
                          fontSize: "12px",
                          color: "#8a94a3",
                          mr: 1,
                        }}
                      >
                        days
                      </Typography>
                    ),
                  }}
                  sx={inputSx}
                  disabled={configLoading}
                  inputProps={{ min: 0 }}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  type="number"
                  label="Carry Forward Limit"
                  value={
                    editingLeaveType.carryForwardLimit ?? ""
                  }
                  onChange={(e) =>
                    handleChange(
                      "carryForwardLimit",
                      Number(e.target.value)
                    )
                  }
                  InputProps={{
                    endAdornment: (
                      <Typography
                        sx={{
                          fontSize: "12px",
                          color: "#8a94a3",
                          mr: 1,
                        }}
                      >
                        days
                      </Typography>
                    ),
                  }}
                  sx={inputSx}
                  disabled={
                    configLoading ||
                    !editingLeaveType.carryForward
                  }
                  inputProps={{ min: 0 }}
                />
              </Grid>
            </Grid>
          </Box>


          {/* Leave Configuration */}
          <Box>
            <SectionHeader
              icon={<SettingsRoundedIcon fontSize="small" />}
              title="Leave Configuration"
              description="Define payment, carry-forward and availability settings."
            />

            <Grid container spacing={2}>
              {/* Paid Leave */}
              <Grid item xs={12} sm={6}>
                <FormControl
                  fullWidth
                  sx={inputSx}
                  disabled={configLoading}
                >
                  <InputLabel>Paid Leave</InputLabel>

                  <Select
                    value={
                      editingLeaveType.paid
                        ? "YES"
                        : "NO"
                    }
                    label="Paid Leave"
                    onChange={(e) =>
                      handleChange(
                        "paid",
                        e.target.value === "YES"
                      )
                    }
                  >
                    <MenuItem value="YES">
                      <Stack
                        direction="row"
                        alignItems="center"
                        spacing={1}
                      >
                        <PaymentsRoundedIcon
                          sx={{
                            fontSize: 18,
                            color: "#2e7d32",
                          }}
                        />

                        <span>Yes</span>
                      </Stack>
                    </MenuItem>

                    <MenuItem value="NO">
                      No
                    </MenuItem>
                  </Select>
                </FormControl>
              </Grid>


              {/* Carry Forward */}
              <Grid item xs={12} sm={6}>
                <FormControl
                  fullWidth
                  sx={inputSx}
                  disabled={configLoading}
                >
                  <InputLabel>Carry Forward</InputLabel>

                  <Select
                    value={
                      editingLeaveType.carryForward
                        ? "YES"
                        : "NO"
                    }
                    label="Carry Forward"
                    onChange={(e) =>
                      handleChange(
                        "carryForward",
                        e.target.value === "YES"
                      )
                    }
                  >
                    <MenuItem value="YES">
                      Yes
                    </MenuItem>

                    <MenuItem value="NO">
                      No
                    </MenuItem>
                  </Select>
                </FormControl>
              </Grid>


              {/* Status */}
              <Grid item xs={12} sm={6}>
                <FormControl
                  fullWidth
                  sx={inputSx}
                  disabled={configLoading}
                >
                  <InputLabel>Status</InputLabel>

                  <Select
                    value={
                      editingLeaveType.status || "ACTIVE"
                    }
                    label="Status"
                    onChange={(e) =>
                      handleChange(
                        "status",
                        e.target.value
                      )
                    }
                  >
                    <MenuItem value="ACTIVE">
                      Active
                    </MenuItem>

                    <MenuItem value="INACTIVE">
                      Inactive
                    </MenuItem>
                  </Select>
                </FormControl>
              </Grid>
            </Grid>
          </Box>
        </DialogContent>
      )}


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
            disabled={configLoading}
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
            startIcon={
              editingLeaveType?.id ? (
                <SaveRoundedIcon />
              ) : (
                <AddRoundedIcon />
              )
            }
            onClick={handleSave}
            disabled={
              configLoading ||
              !editingLeaveType?.name?.trim() ||
              !editingLeaveType?.code?.trim()
            }
            sx={{
              minWidth: 120,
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
            {configLoading
              ? "Saving..."
              : editingLeaveType?.id
              ? "Update"
              : "Save"}
          </Button>
        </Stack>
      </DialogActions>
    </Dialog>
  )
}

export default LeaveTypeConfigDialog