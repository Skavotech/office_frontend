import React from "react";
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  IconButton,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

import BusinessOutlinedIcon from "@mui/icons-material/BusinessOutlined";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";

const paperProps = {
  sx: {
    borderRadius: 3,
    overflow: "hidden",
    border: "1px solid #e5ebe7",
    boxShadow: "0 24px 70px rgba(36, 57, 49, 0.18)",
  },
};

const fieldSx = {
  "& .MuiOutlinedInput-root": {
    borderRadius: 2,
    backgroundColor: "#fff",
    fontSize: 13,
    "& fieldset": {
      borderColor: "#dfe8e3",
    },
    "&:hover fieldset": {
      borderColor: "#c8d9d1",
    },
    "&.Mui-focused fieldset": {
      borderColor: "#2f7e5d",
    },
  },

  "& .MuiInputLabel-root": {
    color: "#718079",
    fontSize: 13,
  },

  "& .MuiInputLabel-root.Mui-focused": {
    color: "#2f7e5d",
  },
};

export default function AddDepartmentDialog({
  open,
  onClose,
  newDepartment,
  setNewDepartment,
  employees = [],
  handleCreateDepartment,
}) {
  const updateDepartment = (field, value) => {
    setNewDepartment((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const isNameValid = newDepartment?.name?.trim();

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
      PaperProps={paperProps}
    >
      {/* HEADER */}
      <DialogTitle
        sx={{
          p: 0,
          background:
            "linear-gradient(135deg, #f2faf6 0%, #ffffff 70%)",
          borderBottom: "1px solid #e7ece9",
        }}
      >
        <Box
          sx={{
            px: 3,
            py: 2.2,
            display: "flex",
            alignItems: "center",
            gap: 1.7,
          }}
        >
          {/* ICON */}
          <Box
            sx={{
              width: 46,
              height: 46,
              flexShrink: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: 2.5,
              backgroundColor: "#dcefe7",
              color: "#2f7e5d",
              border: "1px solid #d0e6dc",
            }}
          >
            <BusinessOutlinedIcon sx={{ fontSize: 23 }} />
          </Box>

          {/* TITLE */}
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography
              sx={{
                fontSize: 18,
                fontWeight: 800,
                color: "#293a35",
                lineHeight: 1.3,
              }}
            >
              Add Department
            </Typography>

            <Typography
              sx={{
                mt: 0.4,
                fontSize: 11,
                color: "#899791",
              }}
            >
              Create a new department and assign its manager.
            </Typography>
          </Box>

          {/* CLOSE */}
          <IconButton
            onClick={onClose}
            size="small"
            sx={{
              width: 36,
              height: 36,
              flexShrink: 0,
              border: "1px solid #dfe7e3",
              color: "#718079",
              backgroundColor: "#fff",
              "&:hover": {
                backgroundColor: "#f5f8f6",
                borderColor: "#cbd9d2",
              },
            }}
          >
            <CloseRoundedIcon sx={{ fontSize: 18 }} />
          </IconButton>
        </Box>
      </DialogTitle>

      {/* CONTENT */}
      <DialogContent
        sx={{
          px: 3,
          py: 2.5,
          backgroundColor: "#fff",
        }}
      >
        <Stack spacing={2.2}>
          {/* BASIC INFORMATION */}
          <Box
            sx={{
              p: 1.5,
              borderRadius: 2,
              backgroundColor: "#f8fbf9",
              border: "1px solid #e5ece8",
            }}
          >
            <Typography
              sx={{
                fontSize: 11,
                fontWeight: 800,
                color: "#293a35",
                textTransform: "uppercase",
                letterSpacing: 0.7,
              }}
            >
              Department Information
            </Typography>

            <Typography
              sx={{
                mt: 0.35,
                fontSize: 10.5,
                color: "#899791",
              }}
            >
              Add the basic details for the new department.
            </Typography>
          </Box>

          {/* DEPARTMENT NAME */}
          <TextField
            label="Department Name"
            fullWidth
            required
            value={newDepartment?.name || ""}
            onChange={(event) =>
              updateDepartment("name", event.target.value)
            }
            placeholder="e.g. Development"
            sx={fieldSx}
          />

          {/* DESCRIPTION */}
          <TextField
            label="Description"
            fullWidth
            multiline
            minRows={4}
            value={newDepartment?.description || ""}
            onChange={(event) =>
              updateDepartment("description", event.target.value)
            }
            placeholder="Briefly describe the department..."
            sx={fieldSx}
          />

          {/* MANAGER */}
          <FormControl fullWidth sx={fieldSx}>
            <InputLabel>Department Manager</InputLabel>

            <Select
              label="Department Manager"
              value={newDepartment?.manager || ""}
              onChange={(event) =>
                updateDepartment("manager", event.target.value)
              }
              displayEmpty={false}
              MenuProps={{
                PaperProps: {
                  sx: {
                    mt: 0.5,
                    borderRadius: 2,
                    border: "1px solid #e3ebe6",
                    boxShadow:
                      "0 12px 30px rgba(27, 52, 39, 0.10)",
                    "& .MuiMenuItem-root": {
                      fontSize: 12.5,
                      py: 1.1,
                    },
                  },
                },
              }}
            >
              {employees.length > 0 ? (
                employees.map((employee) => (
                  <MenuItem
                    key={employee.id}
                    value={employee.name}
                  >
                    <Box>
                      <Typography
                        sx={{
                          fontSize: 12.5,
                          fontWeight: 600,
                          color: "#293a35",
                        }}
                      >
                        {employee.name}
                      </Typography>

                      {employee.designation && (
                        <Typography
                          sx={{
                            mt: 0.2,
                            fontSize: 10,
                            color: "#899791",
                          }}
                        >
                          {employee.designation}
                        </Typography>
                      )}
                    </Box>
                  </MenuItem>
                ))
              ) : (
                <MenuItem disabled>
                  <Typography
                    sx={{
                      fontSize: 12,
                      color: "#899791",
                    }}
                  >
                    No employees available
                  </Typography>
                </MenuItem>
              )}
            </Select>
          </FormControl>
        </Stack>
      </DialogContent>

      {/* ACTIONS */}
      <DialogActions
        sx={{
          px: 3,
          py: 1.7,
          borderTop: "1px solid #e7ece9",
          backgroundColor: "#fafcfb",
          gap: 1,
        }}
      >
        <Button
          onClick={onClose}
          sx={{
            minWidth: 80,
            minHeight: 38,
            px: 1.8,
            borderRadius: 2,
            textTransform: "none",
            fontSize: 12,
            fontWeight: 700,
            color: "#60736a",
            "&:hover": {
              backgroundColor: "#eef4f1",
            },
          }}
        >
          Cancel
        </Button>

        <Button
          variant="contained"
          onClick={handleCreateDepartment}
          disabled={!isNameValid}
          sx={{
            minHeight: 38,
            px: 2,
            borderRadius: 2,
            textTransform: "none",
            fontSize: 12,
            fontWeight: 700,
            backgroundColor: "#2f7e5d",
            boxShadow: "none",
            "&:hover": {
              backgroundColor: "#276b50",
              boxShadow: "none",
            },
            "&.Mui-disabled": {
              backgroundColor: "#dfe8e3",
              color: "#9aa6a1",
            },
          }}
        >
          Create Department
        </Button>
      </DialogActions>
    </Dialog>
  );
}
