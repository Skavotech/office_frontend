import React from "react"

import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material"

import CloseRoundedIcon from "@mui/icons-material/CloseRounded"
import CancelRoundedIcon from "@mui/icons-material/CancelRounded"
import WarningAmberRoundedIcon from "@mui/icons-material/WarningAmberRounded"


const RejectLeaveRequestDialog = ({
  open,
  onClose,
  rejectionReason,
  setRejectionReason,
  onReject,
  request,
}) => {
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
              Reject Leave Request
            </Typography>

            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ mt: 0.3 }}
            >
              Provide a reason before rejecting this request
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
        {/* Warning / Request Summary */}
        <Paper
          elevation={0}
          sx={{
            p: 2,
            mb: 2.5,
            borderRadius: 2.5,
            border: "1px solid",
            borderColor: "#f1d4d4",
            backgroundColor: "#fff8f8",
          }}
        >
          <Stack
            direction="row"
            spacing={1.5}
            alignItems="flex-start"
          >
            <Box
              sx={{
                width: 38,
                height: 38,
                borderRadius: 1.5,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: "#fdecec",
                color: "#d32f2f",
                flexShrink: 0,
              }}
            >
              <WarningAmberRoundedIcon fontSize="small" />
            </Box>

            <Box>
              <Typography
                sx={{
                  fontSize: "13px",
                  fontWeight: 700,
                  color: "#7f1d1d",
                  mb: 0.4,
                }}
              >
                Rejecting this leave request
              </Typography>

              <Typography
                variant="body2"
                sx={{
                  color: "#6b4b4b",
                  lineHeight: 1.6,
                }}
              >
                {request?.employee
                  ? `You are about to reject ${request.employee}'s leave request.`
                  : "You are about to reject this leave request."}
              </Typography>
            </Box>
          </Stack>
        </Paper>

        {/* Rejection Reason */}
        <Box>
          <Typography
            sx={{
              fontSize: "14px",
              fontWeight: 700,
              color: "#374151",
              mb: 1,
            }}
          >
            Rejection Reason
          </Typography>

          <TextField
            fullWidth
            multiline
            minRows={4}
            placeholder="Enter the reason for rejecting this leave request..."
            value={rejectionReason}
            onChange={(e) =>
              setRejectionReason(e.target.value)
            }
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: 2,
                backgroundColor: "#fff",
                alignItems: "flex-start",
              },

              "& .MuiOutlinedInput-root:hover fieldset": {
                borderColor: "#b8c1bc",
              },

              "& .MuiOutlinedInput-root.Mui-focused fieldset": {
                borderColor: "#d32f2f",
                borderWidth: "1px",
              },
            }}
          />

          <Typography
            variant="caption"
            color="text.secondary"
            sx={{
              display: "block",
              mt: 0.8,
              textAlign: "right",
            }}
          >
            {rejectionReason?.length || 0} characters
          </Typography>
        </Box>
      </DialogContent>

      {/* Actions */}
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
          onClick={onClose}
          sx={{
            minWidth: 100,
            textTransform: "none",
            fontWeight: 600,
            borderRadius: 1.8,
            color: "#4b5563",
            borderColor: "#d1d5db",
            "&:hover": {
              borderColor: "#9ca3af",
              backgroundColor: "#f9fafb",
            },
          }}
        >
          Cancel
        </Button>

        <Button
          variant="contained"
          color="error"
          startIcon={<CancelRoundedIcon />}
          disabled={!rejectionReason?.trim()}
          onClick={onReject}
          sx={{
            minWidth: 135,
            textTransform: "none",
            fontWeight: 600,
            borderRadius: 1.8,
            boxShadow: "none",
            "&:hover": {
              boxShadow: "none",
            },
          }}
        >
          Reject Leave
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default RejectLeaveRequestDialog

