import {
  Avatar,
  Box,
  Chip,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  LinearProgress,
  Stack,
  Typography,
} from "@mui/material";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import GroupsOutlinedIcon from "@mui/icons-material/GroupsOutlined";

export default function DepartmentEmployeesDialog({
  open,
  onClose,
  department,
  employees,
}) {
  const departmentEmployees = employees.filter(
    (employee) => employee.department === department?.name
  );

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="md"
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
        <Box
          sx={{
            px: { xs: 2, sm: 3 },
            py: 2.2,
            display: "flex",
            alignItems: "center",
            gap: 1.5,
          }}
        >
          <Box
            sx={{
              width: 46,
              height: 46,
              display: "grid",
              placeItems: "center",
              flexShrink: 0,
              borderRadius: 2.5,
              color: "#2f7e5d",
              backgroundColor: "#dcefe7",
              border: "1px solid #d0e6dc",
            }}
          >
            <GroupsOutlinedIcon />
          </Box>
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography
              sx={{
                color: "#293a35",
                fontSize: 18,
                fontWeight: 800,
              }}
            >
              {department?.name} Employees
            </Typography>
            <Typography sx={{ mt: 0.35, color: "#899791", fontSize: 11 }}>
              Team members, designations and current performance
            </Typography>
          </Box>
          <IconButton
            onClick={onClose}
            size="small"
            sx={{
              border: "1px solid #dfe7e3",
              color: "#718079",
              backgroundColor: "#fff",
            }}
          >
            <CloseRoundedIcon sx={{ fontSize: 18 }} />
          </IconButton>
        </Box>
      </DialogTitle>

      <DialogContent sx={{ p: { xs: 2, sm: 3 }, backgroundColor: "#fbfdfc" }}>
        <Stack spacing={1.5}>
          {departmentEmployees.length > 0 ? (
            departmentEmployees.map((employee) => (
              <Box
                key={employee.id}
                sx={{
                  p: 1.8,
                  borderRadius: 2.5,
                  border: "1px solid #e4ece7",
                  backgroundColor: "#fff",
                  transition: "all .2s ease",
                  "&:hover": {
                    borderColor: "#b9d9c6",
                    boxShadow: "0 8px 20px rgba(47,126,93,.08)",
                  },
                }}
              >
                <Stack
                  direction={{ xs: "column", sm: "row" }}
                  spacing={1.5}
                  alignItems={{ xs: "flex-start", sm: "center" }}
                >
                  <Stack direction="row" spacing={1.2} alignItems="center" sx={{ flex: 1, minWidth: 220 }}>
                    <Avatar
                      sx={{
                        width: 42,
                        height: 42,
                        color: "#2f7e5d",
                        backgroundColor: "#e3f3ea",
                        fontSize: 13,
                        fontWeight: 800,
                      }}
                    >
                      {employee.avatar}
                    </Avatar>
                    <Box>
                      <Typography sx={{ color: "#293a35", fontSize: 13, fontWeight: 800 }}>
                        {employee.name}
                      </Typography>
                      <Typography sx={{ mt: 0.25, color: "#819088", fontSize: 11 }}>
                        {employee.designation}
                      </Typography>
                    </Box>
                  </Stack>

                  <Chip
                    label={`${employee.performance}% performance`}
                    size="small"
                    sx={{
                      color: employee.performance >= 85 ? "#23734f" : "#a05d14",
                      backgroundColor: employee.performance >= 85 ? "#e8f6ed" : "#fff4df",
                      fontWeight: 700,
                      fontSize: 10,
                    }}
                  />

                  <Box sx={{ width: { xs: "100%", sm: 180 } }}>
                    <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
                      <Typography sx={{ color: "#819088", fontSize: 10 }}>
                        Performance
                      </Typography>
                      <Typography sx={{ color: "#49665a", fontSize: 10, fontWeight: 800 }}>
                        {employee.performance}%
                      </Typography>
                    </Stack>
                    <LinearProgress
                      variant="determinate"
                      value={employee.performance}
                      sx={{
                        height: 7,
                        borderRadius: 7,
                        backgroundColor: "#e8f0eb",
                        "& .MuiLinearProgress-bar": {
                          borderRadius: 7,
                          backgroundColor: employee.performance >= 85 ? "#2f7e5d" : "#e39b39",
                        },
                      }}
                    />
                  </Box>
                </Stack>
              </Box>
            ))
          ) : (
            <Box
              sx={{
                py: 6,
                textAlign: "center",
                border: "1px dashed #cbdcd2",
                borderRadius: 2.5,
                backgroundColor: "#fff",
              }}
            >
              <Typography sx={{ color: "#61756a", fontWeight: 700 }}>
                No employees assigned
              </Typography>
              <Typography sx={{ mt: 0.5, color: "#899791", fontSize: 12 }}>
                Employees assigned to this department will appear here.
              </Typography>
            </Box>
          )}
        </Stack>
      </DialogContent>
    </Dialog>
  );
}
