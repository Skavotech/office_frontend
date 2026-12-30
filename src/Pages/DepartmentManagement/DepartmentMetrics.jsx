import React from "react";
import { Box, Card, Grid, Stack, Typography } from "@mui/material";

import BusinessIcon from "@mui/icons-material/Business";
import GroupsOutlinedIcon from "@mui/icons-material/GroupsOutlined";
import WorkOutlineOutlinedIcon from "@mui/icons-material/WorkOutlineOutlined";
import PendingActionsIcon from "@mui/icons-material/PendingActions";

const metrics = [
  {
    key: "departments",
    title: "Total Departments",
    subtitle: "Active departments",
    icon: <BusinessIcon sx={{ fontSize: 22 }} />,
    iconBg: "#eff6ff",
    iconColor: "#2563eb",
    valueColor: "#1f2f2a",
  },
  {
    key: "employees",
    title: "Total Employees",
    subtitle: "Across all departments",
    icon: <GroupsOutlinedIcon sx={{ fontSize: 22 }} />,
    iconBg: "#edf5f1",
    iconColor: "#2f7e5d",
    valueColor: "#1f2f2a",
  },
  {
    key: "projects",
    title: "Active Projects",
    subtitle: "Currently running",
    icon: <WorkOutlineOutlinedIcon sx={{ fontSize: 22 }} />,
    iconBg: "#f5f3ff",
    iconColor: "#7c3aed",
    valueColor: "#1f2f2a",
  },
  {
    key: "tasks",
    title: "Pending Tasks",
    subtitle: "Across departments",
    icon: <PendingActionsIcon sx={{ fontSize: 22 }} />,
    iconBg: "#fff7ed",
    iconColor: "#ea580c",
    valueColor: "#b47a2f",
  },
];

export default function DepartmentMetrics({
  departmentList = [],
  totalEmployees = 42,
  activeProjects = 18,
  pendingTasks = 27,
}) {
  const values = {
    departments: departmentList.length,
    employees: totalEmployees,
    projects: activeProjects,
    tasks: pendingTasks,
  };

  return (
    <Grid container spacing={1.75} sx={{ mb: 2.5 }}>
      {metrics.map((metric) => (
        <Grid item xs={12} sm={6} md={3} key={metric.key}>
          <Card
            sx={{
              height: "100%",
              p: 2,
              borderRadius: 3,
              border: "1px solid #e3ebe6",
              boxShadow: "0 10px 24px rgba(27, 52, 39, 0.05)",
              transition: "all 0.2s ease",
              background:
                "linear-gradient(180deg, #ffffff 0%, #fbfdfb 100%)",

              "&:hover": {
                transform: "translateY(-2px)",
                boxShadow: "0 14px 28px rgba(27, 52, 39, 0.08)",
              },
            }}
          >
            <Stack
              direction="row"
              justifyContent="space-between"
              alignItems="flex-start"
            >
              {/* CONTENT */}
              <Box>
                <Typography
                  sx={{
                    color: "#819088",
                    fontSize: 10.5,
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "0.5px",
                  }}
                >
                  {metric.title}
                </Typography>

                <Typography
                  sx={{
                    color: metric.valueColor,
                    fontSize: 28,
                    fontWeight: 800,
                    lineHeight: 1.2,
                    mt: 0.7,
                  }}
                >
                  {values[metric.key]}
                </Typography>

                <Typography
                  sx={{
                    color: "#8ea09a",
                    fontSize: 10,
                    mt: 0.5,
                  }}
                >
                  {metric.subtitle}
                </Typography>
              </Box>

              {/* ICON */}
              <Box
                sx={{
                  width: 42,
                  height: 42,
                  borderRadius: 2,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  backgroundColor: metric.iconBg,
                  color: metric.iconColor,
                  flexShrink: 0,
                }}
              >
                {metric.icon}
              </Box>
            </Stack>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
}


