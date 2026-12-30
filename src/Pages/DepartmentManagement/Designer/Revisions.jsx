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

import RestartAltIcon from "@mui/icons-material/RestartAlt";
import PendingActionsIcon from "@mui/icons-material/PendingActions";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import VisibilityIcon from "@mui/icons-material/Visibility";
import { useTablePagination } from "../../../UILibrary/data-display/useTablePagination";

const revisions = [
  {
    id: "REV-1001",
    design: "Dashboard UI",
    project: "POSITIIVPLUS",
    requestedBy: "Client",
    reason: "Change primary color and card spacing",
    revision: 2,
    date: "14 Sep 2026",
    status: "In Progress",
  },
  {
    id: "REV-1002",
    design: "Employee Profile",
    project: "HR Management",
    requestedBy: "Manager",
    reason: "Update employee information layout",
    revision: 1,
    date: "13 Sep 2026",
    status: "Pending",
  },
  {
    id: "REV-1003",
    design: "Product Detail Page",
    project: "E-Commerce Platform",
    requestedBy: "Client",
    reason: "Add product specifications section",
    revision: 3,
    date: "12 Sep 2026",
    status: "Completed",
  },
  {
    id: "REV-1004",
    design: "Login Screen",
    project: "CRM Application",
    requestedBy: "Manager",
    reason: "Improve mobile responsiveness",
    revision: 1,
    date: "10 Sep 2026",
    status: "Completed",
  },
];

const Revisions = () => {
  const [filter, setFilter] = useState("All");

  const filtered =
    filter === "All"
      ? revisions
      : revisions.filter((item) => item.status === filter);
  const { visibleRows, pagination } = useTablePagination(filtered);

  return (
    <Box sx={{ p: { xs: 2, md: 3 }, background: "#f7f8fc", minHeight: "100vh" }}>
      <Typography variant="h5" fontWeight={700}>
        Revisions
      </Typography>

      <Typography variant="body2" color="text.secondary">
        Track design revision requests and update their progress
      </Typography>

      <Grid container spacing={2} sx={{ mt: 1 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ p: 2, border: "1px solid #e8ebf0", boxShadow: "none" }}>
            <Stack direction="row" spacing={1.5}>
              <RestartAltIcon sx={{ color: "#61a9b5" }} />
              <Box>
                <Typography variant="body2" color="text.secondary">
                  Total Revisions
                </Typography>
                <Typography variant="h6" fontWeight={700}>
                  24
                </Typography>
              </Box>
            </Stack>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ p: 2, border: "1px solid #e8ebf0", boxShadow: "none" }}>
            <Stack direction="row" spacing={1.5}>
              <PendingActionsIcon sx={{ color: "#61a9b5" }} />
              <Box>
                <Typography variant="body2" color="text.secondary">
                  Pending
                </Typography>
                <Typography variant="h6" fontWeight={700}>
                  7
                </Typography>
              </Box>
            </Stack>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ p: 2, border: "1px solid #e8ebf0", boxShadow: "none" }}>
            <Stack direction="row" spacing={1.5}>
              <WarningAmberIcon sx={{ color: "#61a9b5" }} />
              <Box>
                <Typography variant="body2" color="text.secondary">
                  In Progress
                </Typography>
                <Typography variant="h6" fontWeight={700}>
                  5
                </Typography>
              </Box>
            </Stack>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ p: 2, border: "1px solid #e8ebf0", boxShadow: "none" }}>
            <Stack direction="row" spacing={1.5}>
              <CheckCircleIcon sx={{ color: "#61a9b5" }} />
              <Box>
                <Typography variant="body2" color="text.secondary">
                  Completed
                </Typography>
                <Typography variant="h6" fontWeight={700}>
                  12
                </Typography>
              </Box>
            </Stack>
          </Card>
        </Grid>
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
          <Typography fontWeight={600}>Revision Requests</Typography>

          <Select
            size="small"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            sx={{ minWidth: 160 }}
          >
            <MenuItem value="All">All Revisions</MenuItem>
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
                <TableCell>Design</TableCell>
                <TableCell>Project</TableCell>
                <TableCell>Requested By</TableCell>
                <TableCell>Reason</TableCell>
                <TableCell>Revision</TableCell>
                <TableCell>Date</TableCell>
                <TableCell>Status</TableCell>
                <TableCell align="right">Action</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {visibleRows.map((item) => (
                <TableRow key={item.id} hover>
                  <TableCell>{item.id}</TableCell>

                  <TableCell>
                    <Typography fontWeight={600}>
                      {item.design}
                    </Typography>
                  </TableCell>

                  <TableCell>{item.project}</TableCell>
                  <TableCell>{item.requestedBy}</TableCell>

                  <TableCell sx={{ maxWidth: 260 }}>
                    {item.reason}
                  </TableCell>

                  <TableCell>
                    <Chip
                      size="small"
                      label={`Revision ${item.revision}`}
                    />
                  </TableCell>

                  <TableCell>{item.date}</TableCell>

                  <TableCell>
                    <Chip
                      size="small"
                      label={item.status}
                      color={
                        item.status === "Completed"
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

export default Revisions;