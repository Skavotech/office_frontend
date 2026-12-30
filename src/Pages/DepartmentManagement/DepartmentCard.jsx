import {
  Box,
  Button,
  Card,
  Chip,
  Divider,
  IconButton,
  LinearProgress,
  Stack,
  Typography,
} from "@mui/material";
import GroupsOutlinedIcon from "@mui/icons-material/GroupsOutlined";
import MoreHorizRoundedIcon from "@mui/icons-material/MoreHorizRounded";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import { EmployeeAvatars } from "./Dashboards/dashboardShared";

const departmentStyles = {
  sales: {
    accent: "#2f7e5d",
    color: "#23734f",
    background: "#eaf7f0",
    border: "#cdebd9",
    performance: 84,
  },
  marketing: {
    accent: "#6574c4",
    color: "#5664b1",
    background: "#eff1ff",
    border: "#d9ddfb",
    performance: 81,
  },
  development: {
    accent: "#4778a9",
    color: "#3e6d9b",
    background: "#edf5fc",
    border: "#d5e6f5",
    performance: 89,
  },
  qa: {
    accent: "#c78327",
    color: "#a66b1a",
    background: "#fff6e6",
    border: "#f4dfb7",
    performance: 86,
  },
  hr: {
    accent: "#a05a9e",
    color: "#8b4a89",
    background: "#fdf0fc",
    border: "#efd7ed",
    performance: 91,
  },
};

export default function DepartmentCard({ department, onOpen }) {
  const style = departmentStyles[department.id] || departmentStyles.sales;

  return (
    <div style={{ width: "100%", height: "100%", display: "flex" }}>
      <Card
        sx={{
          height: "100%",
          width: "100%",
          minWidth: 0,
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
          borderRadius: 3.5,
          border: "1px solid #e3ebe6",
          backgroundColor: "#fff",
          boxShadow: "0 8px 24px rgba(27, 52, 39, 0.055)",
          transition: "transform .22s ease, box-shadow .22s ease, border-color .22s ease",
          "&:hover": {
            transform: "translateY(-5px)",
            borderColor: style.border,
            boxShadow: "0 20px 40px rgba(27, 52, 39, 0.12)",
          },
        }}
      >
        <Box
          sx={{
            px: 2.2,
            pt: 2,
            pb: 1.8,
            background: `linear-gradient(135deg, ${style.background} 0%, #ffffff 78%)`,
            borderTop: `5px solid ${style.accent}`,
          }}
        >
          <Stack direction="row" justifyContent="space-between" alignItems="flex-start" gap={1}>
            <Stack direction="row" spacing={1.2} alignItems="center" sx={{ minWidth: 0 }}>
              <Box
                sx={{
                  width: 42,
                  height: 42,
                  display: "grid",
                  placeItems: "center",
                  flexShrink: 0,
                  borderRadius: 2,
                  color: style.color,
                  backgroundColor: "#fff",
                  border: `1px solid ${style.border}`,
                  boxShadow: "0 5px 12px rgba(47, 126, 93, .08)",
                }}
              >
                {department.icon}
              </Box>
              <Box sx={{ minWidth: 0 }}>
                <Typography
                  sx={{
                    fontSize: 16,
                    lineHeight: 1.25,
                    fontWeight: 800,
                    color: "#293a35",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                >
                  {department.name}
                </Typography>
                <Typography sx={{ mt: 0.35, fontSize: 10.5, color: "#899791", fontWeight: 700 }}>
                  DEPARTMENT OVERVIEW
                </Typography>
              </Box>
            </Stack>
            <IconButton size="small" sx={{ color: "#899791" }}>
              <MoreHorizRoundedIcon fontSize="small" />
            </IconButton>
          </Stack>

          <Stack direction="row" spacing={0.8} flexWrap="wrap" sx={{ mt: 1.7 }}>
            <Chip
              label="Active"
              size="small"
              sx={{
                height: 25,
                color: style.color,
                backgroundColor: style.background,
                border: `1px solid ${style.border}`,
                fontSize: 10.5,
                fontWeight: 800,
              }}
            />
            <Chip
              label={`${department.employees} employees`}
              size="small"
              variant="outlined"
              sx={{
                height: 25,
                color: "#60736a",
                borderColor: "#dfece5",
                fontSize: 10.5,
                fontWeight: 600,
              }}
            />
          </Stack>
        </Box>

        <Box sx={{ p: 2.2, pt: 1.8, flex: 1 }}>
          <Typography
            sx={{
              minHeight: 42,
              color: "#718079",
              fontSize: 12,
              lineHeight: 1.7,
            }}
          >
            {department.description}
          </Typography>

          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
            sx={{
              mt: 1.8,
              p: 1.25,
              borderRadius: 2.2,
              backgroundColor: "#fbfdfc",
              border: "1px solid #e6ece8",
            }}
          >
            <Stack direction="row" spacing={1} alignItems="center">
              <GroupsOutlinedIcon sx={{ color: "#b4c4bc", fontSize: 20 }} />
              <Box>
                <Typography sx={{ fontSize: 9.5, color: "#899791", textTransform: "uppercase", letterSpacing: ".05em" }}>
                  Team size
                </Typography>
                <Typography sx={{ mt: 0.2, fontSize: 12.5, fontWeight: 700, color: "#293a35" }}>
                  {department.employees} active employees
                </Typography>
              </Box>
            </Stack>
            <EmployeeAvatars count={Math.min(department.employees, 4)} />
          </Stack>

          <Box sx={{ mt: 2 }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 0.7 }}>
              <Typography sx={{ fontSize: 11, color: "#60736a", fontWeight: 700, textTransform: "uppercase", letterSpacing: ".05em" }}>
                Department performance
              </Typography>
              <Typography sx={{ fontSize: 14, color: style.color, fontWeight: 800 }}>
                {style.performance}%
              </Typography>
            </Stack>
            <LinearProgress
              variant="determinate"
              value={style.performance}
              sx={{
                height: 9,
                borderRadius: 5,
                backgroundColor: "#e7f0eb",
                "& .MuiLinearProgress-bar": {
                  borderRadius: 5,
                  background: `linear-gradient(90deg, ${style.accent}, #8cc9a9)`,
                },
              }}
            />
          </Box>

          <Stack direction="row" spacing={1} sx={{ mt: 1.8 }}>
            <Box sx={{ flex: 1, p: 1.15, borderRadius: 2, backgroundColor: "#fbfdfc", border: "1px solid #e6ece8", textAlign: "center" }}>
              <TrendingUpIcon sx={{ color: style.accent, fontSize: 19 }} />
              <Typography sx={{ mt: 0.3, fontSize: 9.5, color: "#899791", fontWeight: 700, textTransform: "uppercase" }}>
                Performance
              </Typography>
            </Box>
            <Box sx={{ flex: 1, p: 1.15, borderRadius: 2, backgroundColor: "#fbfdfc", border: "1px solid #e6ece8", textAlign: "center" }}>
              <GroupsOutlinedIcon sx={{ color: "#6574c4", fontSize: 19 }} />
              <Typography sx={{ mt: 0.3, fontSize: 9.5, color: "#899791", fontWeight: 700, textTransform: "uppercase" }}>
                Team
              </Typography>
            </Box>
          </Stack>

          <Divider sx={{ my: 1.8, borderColor: "#edf1ef" }} />
          <Button
            fullWidth
            variant="contained"
            startIcon={<VisibilityOutlinedIcon />}
            onClick={() => onOpen(department.id)}
            sx={{
              minHeight: 40,
              borderRadius: 2,
              backgroundColor: style.accent,
              textTransform: "none",
              fontWeight: 700,
              boxShadow: `0 7px 16px ${style.accent}35`,
              "&:hover": {
                backgroundColor: style.color,
                boxShadow: `0 9px 20px ${style.accent}45`,
              },
            }}
          >
            View Dashboard
          </Button>
        </Box>
      </Card>
    </div>
  );
}
