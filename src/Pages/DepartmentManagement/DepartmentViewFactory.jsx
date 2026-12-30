import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Stack,
  Typography,
} from "@mui/material";
import ExpandMoreRoundedIcon from "@mui/icons-material/ExpandMoreRounded";
import DashboardCustomizeOutlinedIcon from "@mui/icons-material/DashboardCustomizeOutlined";
import GroupsOutlinedIcon from "@mui/icons-material/GroupsOutlined";
import DepartmentViewTable from "./DepartmentViewTable";

export default function DepartmentViewFactory({ title, subtitle, Dashboard, employees }) {
  return (
    <Stack spacing={2}>
      <Accordion
        defaultExpanded
        disableGutters
        sx={{
          overflow: "hidden",
          borderRadius: 3,
          border: "1px solid #dcebe3",
          backgroundColor: "#f8fbf9",
          boxShadow: "0 10px 28px rgba(42, 67, 56, 0.06)",
          "&:before": { display: "none" },
          "&.Mui-expanded": { margin: 0 },
        }}
      >
        <AccordionSummary
          expandIcon={<ExpandMoreRoundedIcon />}
          sx={{
            minHeight: 62,
            px: { xs: 2, sm: 2.5 },
            background: "linear-gradient(135deg, #f2faf6 0%, #ffffff 75%)",
            "&.Mui-expanded": { minHeight: 62 },
            "& .MuiAccordionSummary-content": { my: 1.25 },
            "& .MuiAccordionSummary-content.Mui-expanded": { my: 1.25 },
          }}
        >
          <Stack direction="row" spacing={1.2} alignItems="center">
            <Box
              sx={{
                width: 38,
                height: 38,
                display: "grid",
                placeItems: "center",
                borderRadius: 2,
                color: "#2f7e5d",
                backgroundColor: "#dcefe7",
              }}
            >
              <DashboardCustomizeOutlinedIcon fontSize="small" />
            </Box>
            <Box>
              <Typography sx={{ color: "#293a35", fontSize: 14, fontWeight: 800 }}>
                {title} Dashboard
              </Typography>
              <Typography sx={{ mt: 0.2, color: "#899791", fontSize: 10.5 }}>
                {subtitle}
              </Typography>
            </Box>
          </Stack>
        </AccordionSummary>
        <AccordionDetails sx={{ p: { xs: 1.5, sm: 2 }, backgroundColor: "#f8fbf9" }}>
          <Dashboard />
        </AccordionDetails>
      </Accordion>

      <Accordion
        defaultExpanded
        disableGutters
        sx={{
          overflow: "hidden",
          borderRadius: 3,
          border: "1px solid #dcebe3",
          backgroundColor: "#f8fbf9",
          boxShadow: "0 10px 28px rgba(42, 67, 56, 0.06)",
          "&:before": { display: "none" },
          "&.Mui-expanded": { margin: 0 },
        }}
      >
        <AccordionSummary
          expandIcon={<ExpandMoreRoundedIcon />}
          sx={{
            minHeight: 62,
            px: { xs: 2, sm: 2.5 },
            background: "linear-gradient(135deg, #f2faf6 0%, #ffffff 75%)",
            "&.Mui-expanded": { minHeight: 62 },
            "& .MuiAccordionSummary-content": { my: 1.25 },
            "& .MuiAccordionSummary-content.Mui-expanded": { my: 1.25 },
          }}
        >
          <Stack direction="row" spacing={1.2} alignItems="center">
            <Box
              sx={{
                width: 38,
                height: 38,
                display: "grid",
                placeItems: "center",
                borderRadius: 2,
                color: "#2f7e5d",
                backgroundColor: "#dcefe7",
              }}
            >
              <GroupsOutlinedIcon fontSize="small" />
            </Box>
            <Box>
              <Typography sx={{ color: "#293a35", fontSize: 14, fontWeight: 800 }}>
                {title} Team Performance
              </Typography>
              <Typography sx={{ mt: 0.2, color: "#899791", fontSize: 10.5 }}>
                Employee designation and performance overview
              </Typography>
            </Box>
          </Stack>
        </AccordionSummary>
        <AccordionDetails sx={{ p: { xs: 1.5, sm: 2 }, backgroundColor: "#f8fbf9" }}>
          <DepartmentViewTable
            title={`${title} Team`}
            subtitle={subtitle}
            employees={employees}
          />
        </AccordionDetails>
      </Accordion>
    </Stack>
  );
}
