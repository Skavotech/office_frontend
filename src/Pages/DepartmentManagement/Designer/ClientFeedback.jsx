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
} from "@mui/material";

import RateReviewOutlinedIcon from "@mui/icons-material/RateReviewOutlined";
import PendingActionsIcon from "@mui/icons-material/PendingActions";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import ReplyOutlinedIcon from "@mui/icons-material/ReplyOutlined";
import VisibilityIcon from "@mui/icons-material/Visibility";
import { useTablePagination } from "../../../UILibrary/data-display/useTablePagination";

const feedbackData = [
  {
    id: "FB-1001",
    client: "Aditya Birla",
    project: "POSITIIVPLUS",
    subject: "Dashboard color update",
    received: "14 Sep 2026",
    priority: "High",
    status: "Pending",
  },
  {
    id: "FB-1002",
    client: "ABC Solutions",
    project: "CRM Application",
    subject: "Login screen approved",
    received: "13 Sep 2026",
    priority: "Low",
    status: "Approved",
  },
  {
    id: "FB-1003",
    client: "TechWorld",
    project: "HR Management",
    subject: "Employee profile changes",
    received: "12 Sep 2026",
    priority: "Medium",
    status: "In Progress",
  },
  {
    id: "FB-1004",
    client: "Fashion Hub",
    project: "E-Commerce Platform",
    subject: "Product page revision",
    received: "11 Sep 2026",
    priority: "High",
    status: "Pending",
  },
];

const ClientFeedback = () => {
  const [filter, setFilter] = useState("All");

  const filtered =
    filter === "All"
      ? feedbackData
      : feedbackData.filter((item) => item.status === filter);
  const { visibleRows, pagination } = useTablePagination(filtered);

  return (
    <Box sx={{ p: { xs: 2, md: 3 }, background: "#f7f8fc", minHeight: "100vh" }}>
      <Typography variant="h5" fontWeight={700}>
        Client Feedback
      </Typography>

      <Typography variant="body2" color="text.secondary">
        Review and manage feedback received from clients
      </Typography>

      <Grid container spacing={2} sx={{ mt: 1 }}>
        {[
          ["Total Feedback", "28", <RateReviewOutlinedIcon />],
          ["Pending", "10", <PendingActionsIcon />],
          ["In Progress", "6", <ReplyOutlinedIcon />],
          ["Approved", "12", <CheckCircleIcon />],
        ].map(([title, value, icon]) => (
          <Grid item xs={12} sm={6} md={3} key={title}>
            <Card
              sx={{
                p: 2,
                border: "1px solid #e8ebf0",
                boxShadow: "none",
              }}
            >
              <Stack direction="row" spacing={1.5}>
                <Box sx={{ color: "#61a9b5" }}>{icon}</Box>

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
          </Grid>
        ))}
      </Grid>

      <Card
        sx={{
          mt: 3,
          border: "1px solid #e8ebf0",
          boxShadow: "none",
        }}
      >
        <Stack
          direction={{ xs: "column", sm: "row" }}
          justifyContent="space-between"
          spacing={2}
          sx={{ p: 2 }}
        >
          <Typography fontWeight={600}>Client Feedback</Typography>

          <Select
            size="small"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            sx={{ minWidth: 160 }}
          >
            <MenuItem value="All">All Feedback</MenuItem>
            <MenuItem value="Pending">Pending</MenuItem>
            <MenuItem value="In Progress">In Progress</MenuItem>
            <MenuItem value="Approved">Approved</MenuItem>
          </Select>
        </Stack>

        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>ID</TableCell>
                <TableCell>Client</TableCell>
                <TableCell>Project</TableCell>
                <TableCell>Feedback</TableCell>
                <TableCell>Received</TableCell>
                <TableCell>Priority</TableCell>
                <TableCell>Status</TableCell>
                <TableCell align="right">Action</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {visibleRows.map((item) => (
                <TableRow key={item.id} hover>
                  <TableCell>{item.id}</TableCell>
                  <TableCell>{item.client}</TableCell>
                  <TableCell>{item.project}</TableCell>

                  <TableCell>
                    <Typography fontWeight={600}>
                      {item.subject}
                    </Typography>
                  </TableCell>

                  <TableCell>{item.received}</TableCell>

                  <TableCell>
                    <Chip
                      size="small"
                      label={item.priority}
                      color={
                        item.priority === "High"
                          ? "error"
                          : item.priority === "Medium"
                          ? "warning"
                          : "default"
                      }
                    />
                  </TableCell>

                  <TableCell>
                    <Chip
                      size="small"
                      label={item.status}
                      color={
                        item.status === "Approved"
                          ? "success"
                          : item.status === "In Progress"
                          ? "info"
                          : "warning"
                      }
                    />
                  </TableCell>

                  <TableCell align="right">
                    <IconButton size="small">
                      <VisibilityIcon fontSize="small" />
                    </IconButton>

                    <IconButton size="small">
                      <ReplyOutlinedIcon fontSize="small" />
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

export default ClientFeedback;