import React from "react"

import {
  Alert,
  Avatar,
  Box,
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
  IconButton,
  Paper,
  Stack,
  Typography,
} from "@mui/material"

import CloseRoundedIcon from "@mui/icons-material/CloseRounded"
import CalendarMonthRoundedIcon from "@mui/icons-material/CalendarMonthRounded"
import EventAvailableRoundedIcon from "@mui/icons-material/EventAvailableRounded"
import AccessTimeRoundedIcon from "@mui/icons-material/AccessTimeRounded"
import PersonRoundedIcon from "@mui/icons-material/PersonRounded"
import DescriptionRoundedIcon from "@mui/icons-material/DescriptionRounded"
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded"
import CancelRoundedIcon from "@mui/icons-material/CancelRounded"


const LeaveRequestDetailsDialog = ({
  open,
  request,
  onClose,
  onApprove,
  onReject,
  formatDate,
  getStatusColor,
}) => {
  if (!request) return null

  const employeeInitial = request.employee?.charAt(0)?.toUpperCase() || "U"

  const detailItems = [
    {
      label: "Leave Type",
      value: request.leaveType,
      icon: <EventAvailableRoundedIcon />,
    },
    {
      label: "From",
      value: formatDate(request.from),
      icon: <CalendarMonthRoundedIcon />,
    },
    {
      label: "To",
      value: formatDate(request.to),
      icon: <CalendarMonthRoundedIcon />,
    },
    {
      label: "Total Days",
      value: `${request.days} ${request.days === 1 ? "Day" : "Days"}`,
      icon: <AccessTimeRoundedIcon />,
    },
    {
      label: "Applied On",
      value: formatDate(request.appliedAt),
      icon: <CalendarMonthRoundedIcon />,
    },
  ]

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
        },
      }}
    >
      {/* Header */}
      <DialogTitle
        sx={{
          px: 3,
          py: 2,
          borderBottom: "1px solid",
          borderColor: "divider",
          backgroundColor: "#fafbfc",
        }}
      >
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="space-between"
        >
          <Box>
            <Typography
              sx={{
                fontSize: "18px",
                fontWeight: 700,
                color: "#1f2937",
              }}
            >
              Leave Request Details
            </Typography>

            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ mt: 0.3 }}
            >
              Review the employee leave request
            </Typography>
          </Box>

          <IconButton
            onClick={onClose}
            size="small"
            sx={{
              border: "1px solid",
              borderColor: "#e5e7eb",
              backgroundColor: "#fff",
              "&:hover": {
                backgroundColor: "#f3f4f6",
              },
            }}
          >
            <CloseRoundedIcon fontSize="small" />
          </IconButton>
        </Stack>
      </DialogTitle>

      <DialogContent sx={{ p: 3 }}>
        {/* Employee Profile */}
        <Paper
          elevation={0}
          sx={{
            p: 2,
            mb: 3,
            borderRadius: 2.5,
            border: "1px solid",
            borderColor: "#e5e7eb",
            backgroundColor: "#fafbfc",
          }}
        >
          <Stack
            direction="row"
            spacing={1.5}
            alignItems="center"
          >
            <Avatar
              sx={{
                width: 48,
                height: 48,
                fontSize: "18px",
                fontWeight: 700,
                backgroundColor: "#e8f3ef",
                color: "#2f7e5d",
              }}
            >
              {employeeInitial}
            </Avatar>

            <Box sx={{ flex: 1 }}>
              <Typography
                sx={{
                  fontSize: "15px",
                  fontWeight: 700,
                  color: "#1f2937",
                }}
              >
                {request.employee}
              </Typography>

              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ mt: 0.3 }}
              >
                {request.department}
              </Typography>
            </Box>

            <Chip
              label={request.status}
              size="small"
              color={getStatusColor(request.status)}
              sx={{
                fontWeight: 600,
                borderRadius: 1.5,
              }}
            />
          </Stack>
        </Paper>

        {/* Request Information */}
        <Typography
          sx={{
            fontSize: "14px",
            fontWeight: 700,
            color: "#374151",
            mb: 1.5,
          }}
        >
          Request Information
        </Typography>

        <Grid container spacing={1.5}>
          {detailItems.map((item) => (
            <Grid item xs={12} sm={6} key={item.label}>
              <Paper
                elevation={0}
                sx={{
                  p: 1.7,
                  height: "100%",
                  borderRadius: 2,
                  border: "1px solid",
                  borderColor: "#e8ebee",
                  backgroundColor: "#fff",
                }}
              >
                <Stack
                  direction="row"
                  spacing={1.2}
                  alignItems="center"
                >
                  <Box
                    sx={{
                      width: 34,
                      height: 34,
                      borderRadius: 1.5,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      backgroundColor: "#f0f7f4",
                      color: "#2f7e5d",
                      flexShrink: 0,
                    }}
                  >
                    {React.cloneElement(item.icon, {
                      sx: { fontSize: 18 },
                    })}
                  </Box>

                  <Box sx={{ minWidth: 0 }}>
                    <Typography
                      variant="caption"
                      color="text.secondary"
                      sx={{
                        display: "block",
                        fontSize: "11px",
                        mb: 0.2,
                      }}
                    >
                      {item.label}
                    </Typography>

                    <Typography
                      sx={{
                        fontSize: "13px",
                        fontWeight: 600,
                        color: "#1f2937",
                      }}
                    >
                      {item.value || "-"}
                    </Typography>
                  </Box>
                </Stack>
              </Paper>
            </Grid>
          ))}
        </Grid>

        {/* Reason */}
        <Box sx={{ mt: 3 }}>
          <Stack
            direction="row"
            spacing={1}
            alignItems="center"
            sx={{ mb: 1 }}
          >
            <DescriptionRoundedIcon
              sx={{
                fontSize: 18,
                color: "#2f7e5d",
              }}
            />

            <Typography
              sx={{
                fontSize: "14px",
                fontWeight: 700,
                color: "#374151",
              }}
            >
              Reason
            </Typography>
          </Stack>

          <Paper
            elevation={0}
            sx={{
              p: 2,
              borderRadius: 2,
              border: "1px solid",
              borderColor: "#e5e7eb",
              backgroundColor: "#fafbfc",
            }}
          >
            <Typography
              variant="body2"
              sx={{
                color: "#4b5563",
                lineHeight: 1.7,
              }}
            >
              {request.reason || "No reason provided."}
            </Typography>
          </Paper>
        </Box>

        {/* Rejection Reason */}
        {request.status === "REJECTED" && (
          <Alert
            severity="error"
            sx={{
              mt: 2,
              borderRadius: 2,
              alignItems: "flex-start",
            }}
          >
            <Typography
              component="span"
              sx={{ fontWeight: 700 }}
            >
              Rejection Reason:
            </Typography>{" "}
            {request.rejectionReason || "No rejection reason provided."}
          </Alert>
        )}
      </DialogContent>

      {/* Actions */}
      {request.status === "PENDING" && (
        <DialogActions
          sx={{
            px: 3,
            py: 2,
            borderTop: "1px solid",
            borderColor: "divider",
            backgroundColor: "#fafbfc",
            gap: 1,
          }}
        >
          <Button
            variant="outlined"
            color="error"
            startIcon={<CancelRoundedIcon />}
            onClick={() => onReject(request)}
            sx={{
              minWidth: 110,
              textTransform: "none",
              fontWeight: 600,
              borderRadius: 1.8,
            }}
          >
            Reject
          </Button>

          <Button
            variant="contained"
            color="success"
            startIcon={<CheckCircleRoundedIcon />}
            onClick={() => onApprove(request.id)}
            sx={{
              minWidth: 120,
              textTransform: "none",
              fontWeight: 600,
              borderRadius: 1.8,
              boxShadow: "none",
              "&:hover": {
                boxShadow: "none",
              },
            }}
          >
            Approve
          </Button>
        </DialogActions>
      )}

      {/* Close button for non-pending requests */}
      {request.status !== "PENDING" && (
        <DialogActions
          sx={{
            px: 3,
            py: 2,
            borderTop: "1px solid",
            borderColor: "divider",
            backgroundColor: "#fafbfc",
          }}
        >
          <Button
            variant="outlined"
            onClick={onClose}
            sx={{
              minWidth: 90,
              textTransform: "none",
              fontWeight: 600,
              borderRadius: 1.8,
            }}
          >
            Close
          </Button>
        </DialogActions>
      )}
    </Dialog>
  )
}

export default LeaveRequestDetailsDialog
