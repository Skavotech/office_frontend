import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import BusinessOutlinedIcon from "@mui/icons-material/BusinessOutlined";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";

const fieldSx = {
  "& .MuiOutlinedInput-root": {
    borderRadius: 2,
    fontSize: 13,
    "&.Mui-focused fieldset": { borderColor: "#2f7e5d" },
  },
  "& .MuiInputLabel-root.Mui-focused": { color: "#2f7e5d" },
};

export default function EditDepartmentDialog({
  open,
  onClose,
  department,
  onSave,
}) {
  const updateField = (field, value) => {
    onSave({ ...department, [field]: value }, false);
  };

  const handleSave = () => {
    if (!department?.name?.trim()) return;
    onSave(
      {
        ...department,
        name: department.name.trim(),
        description:
          department.description?.trim() ||
          "Department management and activities",
      },
      true
    );
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
      PaperProps={{
        sx: {
          overflow: "hidden",
          borderRadius: 3,
          border: "1px solid #e5ebe7",
          boxShadow: "0 24px 70px rgba(36, 57, 49, 0.18)",
        },
      }}
    >
      <DialogTitle
        sx={{
          p: 0,
          background: "linear-gradient(135deg, #f2faf6 0%, #ffffff 70%)",
          borderBottom: "1px solid #e7ece9",
        }}
      >
        <Box sx={{ px: 3, py: 2.2, display: "flex", alignItems: "center", gap: 1.7 }}>
          <Box
            sx={{
              width: 46,
              height: 46,
              display: "grid",
              placeItems: "center",
              borderRadius: 2.5,
              color: "#2f7e5d",
              backgroundColor: "#dcefe7",
              border: "1px solid #d0e6dc",
            }}
          >
            <BusinessOutlinedIcon />
          </Box>
          <Box sx={{ flex: 1 }}>
            <Typography sx={{ fontSize: 18, fontWeight: 800, color: "#293a35" }}>
              Manage Department
            </Typography>
            <Typography sx={{ mt: 0.4, fontSize: 11, color: "#899791" }}>
              Update the selected department information.
            </Typography>
          </Box>
          <IconButton
            onClick={onClose}
            size="small"
            sx={{ border: "1px solid #dfe7e3", color: "#718079" }}
          >
            <CloseRoundedIcon sx={{ fontSize: 18 }} />
          </IconButton>
        </Box>
      </DialogTitle>

      <DialogContent sx={{ px: 3, py: 2.5 }}>
        <Stack spacing={2}>
          <TextField
            label="Department Name"
            required
            fullWidth
            value={department?.name || ""}
            onChange={(event) => updateField("name", event.target.value)}
            sx={fieldSx}
          />
          <TextField
            label="Description"
            fullWidth
            multiline
            minRows={3}
            value={department?.description || ""}
            onChange={(event) => updateField("description", event.target.value)}
            sx={fieldSx}
          />
        </Stack>
      </DialogContent>

      <DialogActions sx={{ px: 3, py: 2, borderTop: "1px solid #edf1ee" }}>
        <Button onClick={onClose} sx={{ color: "#718079", textTransform: "none" }}>
          Cancel
        </Button>
        <Button
          variant="contained"
          onClick={handleSave}
          disabled={!department?.name?.trim()}
          sx={{
            borderRadius: 2,
            backgroundColor: "#2f7e5d",
            textTransform: "none",
            fontWeight: 700,
            "&:hover": { backgroundColor: "#26694d" },
          }}
        >
          Save Changes
        </Button>
      </DialogActions>
    </Dialog>
  );
}
