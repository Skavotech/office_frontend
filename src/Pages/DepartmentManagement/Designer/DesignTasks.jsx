import React, { useState } from "react";
import {
  Box,
  Button,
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
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import TaskAltIcon from "@mui/icons-material/TaskAlt";
import PendingActionsIcon from "@mui/icons-material/PendingActions";
import RateReviewOutlinedIcon from "@mui/icons-material/RateReviewOutlined";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import VisibilityIcon from "@mui/icons-material/Visibility";
import EditIcon from "@mui/icons-material/Edit";
import { useTablePagination } from "../../../UILibrary/data-display/useTablePagination";

const tasks = [
  {
    id: "DS-1001",
    task: "Dashboard UI Design",
    project: "POSITIIVPLUS",
    type: "UI Design",
    priority: "High",
    dueDate: "18 Sep 2026",
    progress: 75,
    status: "In Progress",
  },
  {
    id: "DS-1002",
    task: "Login Page Design",
    project: "CRM Application",
    type: "UI Design",
    priority: "Medium",
    dueDate: "16 Sep 2026",
    progress: 100,
    status: "Completed",
  },
  {
    id: "DS-1003",
    task: "Employee Profile Screen",
    project: "HR Management",
    type: "UI/UX",
    priority: "High",
    dueDate: "20 Sep 2026",
    progress: 45,
    status: "In Progress",
  },
  {
    id: "DS-1004",
    task: "Product Detail Page",
    project: "E-Commerce Platform",
    type: "Web Design",
    priority: "Low",
    dueDate: "22 Sep 2026",
    progress: 0,
    status: "Pending",
  },
];

const priorityColor = {
  High: "error",
  Medium: "warning",
  Low: "info",
};

const statusColor = {
  "In Progress": "info",
  Completed: "success",
  Pending: "warning",
};

const StatCard = ({ icon, title, value }) => (
  <Card
    sx={{
      p: 2,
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
          color: "#61a9b5",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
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
      </Box>
    </Stack>
  </Card>
);

const DesignTasks = () => {
  const [filter, setFilter] = useState("All");

  const filteredTasks =
    filter === "All"
      ? tasks
      : tasks.filter((task) => task.status === filter);
  const { visibleRows, pagination } = useTablePagination(filteredTasks);

  return (
    <Box sx={{ p: { xs: 2, md: 3 }, background: "#f7f8fc", minHeight: "100vh" }}>
      <Stack
        direction={{ xs: "column", sm: "row" }}
        justifyContent="space-between"
        alignItems={{ xs: "stretch", sm: "center" }}
        spacing={2}
      >
        <Box>
          <Typography variant="h5" fontWeight={700}>
            Design Tasks
          </Typography>

          <Typography variant="body2" color="text.secondary">
            Manage your assigned web design and UI/UX tasks
          </Typography>
        </Box>

        <Button
          variant="contained"
          startIcon={<AddIcon />}
          sx={{
            background: "#61a9b5",
            "&:hover": { background: "#5599a5" },
          }}
        >
          Add Task
        </Button>
      </Stack>

      <Grid container spacing={2} sx={{ mt: 1 }}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            icon={<TaskAltIcon />}
            title="Total Tasks"
            value="32"
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            icon={<PendingActionsIcon />}
            title="Pending"
            value="8"
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            icon={<RateReviewOutlinedIcon />}
            title="In Review"
            value="5"
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            icon={<CheckCircleIcon />}
            title="Completed"
            value="19"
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
          spacing={2}
          sx={{ p: 2 }}
        >
          <Typography fontWeight={600}>My Design Tasks</Typography>

          <Select
            size="small"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            sx={{ minWidth: 160 }}
          >
            <MenuItem value="All">All Tasks</MenuItem>
            <MenuItem value="Pending">Pending</MenuItem>
            <MenuItem value="In Progress">In Progress</MenuItem>
            <MenuItem value="Completed">Completed</MenuItem>
          </Select>
        </Stack>

        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>ID</TableCell>
                <TableCell>Task</TableCell>
                <TableCell>Project</TableCell>
                <TableCell>Type</TableCell>
                <TableCell>Priority</TableCell>
                <TableCell>Due Date</TableCell>
                <TableCell>Progress</TableCell>
                <TableCell>Status</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {visibleRows.map((task) => (
                <TableRow key={task.id} hover>
                  <TableCell>{task.id}</TableCell>

                  <TableCell>
                    <Typography fontWeight={600}>
                      {task.task}
                    </Typography>
                  </TableCell>

                  <TableCell>{task.project}</TableCell>
                  <TableCell>{task.type}</TableCell>

                  <TableCell>
                    <Chip
                      size="small"
                      label={task.priority}
                      color={priorityColor[task.priority]}
                    />
                  </TableCell>

                  <TableCell>{task.dueDate}</TableCell>

                  <TableCell sx={{ minWidth: 140 }}>
                    <Stack direction="row" spacing={1} alignItems="center">
                      <LinearProgress
                        variant="determinate"
                        value={task.progress}
                        sx={{ flex: 1, height: 6, borderRadius: 5 }}
                      />

                      <Typography variant="caption">
                        {task.progress}%
                      </Typography>
                    </Stack>
                  </TableCell>

                  <TableCell>
                    <Chip
                      size="small"
                      label={task.status}
                      color={statusColor[task.status]}
                    />
                  </TableCell>

                  <TableCell align="right">
                    <IconButton size="small">
                      <VisibilityIcon fontSize="small" />
                    </IconButton>

                    <IconButton size="small">
                      <EditIcon fontSize="small" />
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

export default DesignTasks;