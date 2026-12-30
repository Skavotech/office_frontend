import React, { useState } from "react";
import {
  Box,
  Card,
  Chip,
  Grid,
  IconButton,
  MenuItem,
  Select,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  LinearProgress,
  Tooltip,
} from "@mui/material";

import DesignServicesOutlinedIcon from "@mui/icons-material/DesignServicesOutlined";
import TaskAltIcon from "@mui/icons-material/TaskAlt";
import PendingActionsIcon from "@mui/icons-material/PendingActions";
import RateReviewOutlinedIcon from "@mui/icons-material/RateReviewOutlined";
import VisibilityIcon from "@mui/icons-material/Visibility";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import { useTablePagination } from "../../../UILibrary/data-display/useTablePagination";

const projects = [
  {
    id: 1,
    name: "POSITIIVPLUS",
    client: "Aditya Birla",
    type: "Web Application",
    tasks: 18,
    completed: 12,
    designs: 24,
    feedback: 3,
    progress: 72,
    status: "In Progress",
  },
  {
    id: 2,
    name: "CRM Application",
    client: "ABC Solutions",
    type: "Web Application",
    tasks: 14,
    completed: 14,
    designs: 18,
    feedback: 0,
    progress: 100,
    status: "Completed",
  },
  {
    id: 3,
    name: "HR Management",
    client: "TechWorld",
    type: "Dashboard",
    tasks: 22,
    completed: 10,
    designs: 31,
    feedback: 5,
    progress: 48,
    status: "In Progress",
  },
  {
    id: 4,
    name: "E-Commerce Platform",
    client: "Fashion Hub",
    type: "Website",
    tasks: 12,
    completed: 4,
    designs: 15,
    feedback: 2,
    progress: 35,
    status: "In Progress",
  },
];

const statusColor = {
  "In Progress": "info",
  Completed: "success",
  Pending: "warning",
};

const StatCard = ({ icon, title, value, subtitle }) => (
  <Card
    sx={{
      p: 2,
      height: "100%",
      border: "1px solid #e8ebf0",
      boxShadow: "none",
      borderRadius: 2,
    }}
  >
    <Stack direction="row" spacing={1.5} alignItems="center">
      <Box
        sx={{
          width: 42,
          height: 42,
          borderRadius: 2,
          background: "#edf7f8",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#61a9b5",
        }}
      >
        {icon}
      </Box>

      <Box>
        <Typography variant="body2" color="text.secondary">
          {title}
        </Typography>

        <Typography variant="h6" fontWeight={700}>
          {value}
        </Typography>

        {subtitle && (
          <Typography variant="caption" color="text.secondary">
            {subtitle}
          </Typography>
        )}
      </Box>
    </Stack>
  </Card>
);

const DesignerProjects = () => {
  const [filter, setFilter] = useState("All");

  const filteredProjects =
    filter === "All"
      ? projects
      : projects.filter((project) => project.status === filter);
  const { visibleRows, pagination } = useTablePagination(filteredProjects);

  return (
    <Box sx={{ p: { xs: 2, md: 3 }, background: "#f7f8fc", minHeight: "100vh" }}>
      <Typography variant="h5" fontWeight={700}>
        Projects
      </Typography>

      <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
        View projects assigned to you for web design and UI/UX work
      </Typography>

      <Grid container spacing={2} sx={{ mt: 1 }}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            icon={<DesignServicesOutlinedIcon />}
            title="Assigned Projects"
            value="4"
            subtitle="Active projects"
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            icon={<TaskAltIcon />}
            title="Design Tasks"
            value="66"
            subtitle="Across projects"
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            icon={<DesignServicesOutlinedIcon />}
            title="Design Files"
            value="88"
            subtitle="Created files"
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            icon={<RateReviewOutlinedIcon />}
            title="Client Feedback"
            value="10"
            subtitle="Needs attention"
          />
        </Grid>
      </Grid>

      <Card
        sx={{
          mt: 3,
          border: "1px solid #e8ebf0",
          boxShadow: "none",
          borderRadius: 2,
        }}
      >
        <Stack
          direction={{ xs: "column", sm: "row" }}
          justifyContent="space-between"
          alignItems={{ xs: "stretch", sm: "center" }}
          spacing={2}
          sx={{ p: 2 }}
        >
          <Typography fontWeight={600}>My Projects</Typography>

          <Select
            size="small"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            sx={{ minWidth: 150 }}
          >
            <MenuItem value="All">All Projects</MenuItem>
            <MenuItem value="In Progress">In Progress</MenuItem>
            <MenuItem value="Completed">Completed</MenuItem>
            <MenuItem value="Pending">Pending</MenuItem>
          </Select>
        </Stack>

        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Project</TableCell>
                <TableCell>Client</TableCell>
                <TableCell>Type</TableCell>
                <TableCell>Tasks</TableCell>
                <TableCell>Design Files</TableCell>
                <TableCell>Progress</TableCell>
                <TableCell>Status</TableCell>
                <TableCell align="right">Action</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {visibleRows.map((project) => (
                <TableRow key={project.id} hover>
                  <TableCell>
                    <Typography fontWeight={600}>{project.name}</Typography>
                  </TableCell>

                  <TableCell>{project.client}</TableCell>
                  <TableCell>{project.type}</TableCell>

                  <TableCell>
                    {project.completed}/{project.tasks}
                  </TableCell>

                  <TableCell>{project.designs}</TableCell>

                  <TableCell sx={{ minWidth: 150 }}>
                    <Stack direction="row" spacing={1} alignItems="center">
                      <LinearProgress
                        variant="determinate"
                        value={project.progress}
                        sx={{ flex: 1, height: 6, borderRadius: 5 }}
                      />

                      <Typography variant="caption">
                        {project.progress}%
                      </Typography>
                    </Stack>
                  </TableCell>

                  <TableCell>
                    <Chip
                      size="small"
                      label={project.status}
                      color={statusColor[project.status] || "default"}
                    />
                  </TableCell>

                  <TableCell align="right">
                    <Tooltip title="View project">
                      <IconButton size="small">
                        <VisibilityIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>

                    <IconButton size="small">
                      <MoreVertIcon fontSize="small" />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
        {pagination}
      </Card>
    </Box>
  );
};

export default DesignerProjects;