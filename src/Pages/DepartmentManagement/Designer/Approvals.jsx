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
} from "@mui/material";

import PendingActionsIcon from "@mui/icons-material/PendingActions";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from "@mui/icons-material/Cancel";
import VisibilityIcon from "@mui/icons-material/Visibility";
import RateReviewOutlinedIcon from "@mui/icons-material/RateReviewOutlined";
import { useTablePagination } from "../../../UILibrary/data-display/useTablePagination";

const initialApprovals = [
  {
    id: "APR-1001",
    design: "Dashboard Final UI",
    project: "POSITIIVPLUS",
    type: "UI Design",
    submitted: "14 Sep 2026",
    reviewer: "Project Manager",
    status: "Pending",
  },
  {
    id: "APR-1002",
    design: "Login Screen",
    project: "CRM Application",
    type: "UI Design",
    submitted: "13 Sep 2026",
    reviewer: "Client",
    status: "Approved",
  },
  {
    id: "APR-1003",
    design: "Employee Profile",
    project: "HR Management",
    type: "UI/UX",
    submitted: "12 Sep 2026",
    reviewer: "Project Manager",
    status: "Pending",
  },
  {
    id: "APR-1004",
    design: "Product Page",
    project: "E-Commerce Platform",
    type: "Web Design",
    submitted: "10 Sep 2026",
    reviewer: "Client",
    status: "Rejected",
  },
];

const Approvals = () => {
  const [items, setItems] = useState(initialApprovals);
  const [filter, setFilter] = useState("All");

  const handleStatus = (id, status) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status } : item
      )
    );
  };

  const filtered =
    filter === "All"
      ? items
      : items.filter((item) => item.status === filter);
  const { visibleRows, pagination } = useTablePagination(filtered);

  return (
    <Box sx={{ p: { xs: 2, md: 3 }, background: "#f7f8fc", minHeight: "100vh" }}>
      <Typography variant="h5" fontWeight={700}>
        Approvals
      </Typography>

      <Typography variant="body2" color="text.secondary">
        Track design approvals from managers and clients
      </Typography>

      <Grid container spacing={2} sx={{ mt: 1 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ p: 2, border: "1px solid #e8ebf0", boxShadow: "none" }}>
            <Stack direction="row" spacing={1.5}>
              <PendingActionsIcon sx={{ color: "#61a9b5" }} />
              <Box>
                <Typography variant="body2" color="text.secondary">
                  Pending Approvals
                </Typography>
                <Typography variant="h6" fontWeight={700}>
                  {items.filter((x) => x.status === "Pending").length}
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
                  Approved
                </Typography>
                <Typography variant="h6" fontWeight={700}>
                  {items.filter((x) => x.status === "Approved").length}
                </Typography>
              </Box>
            </Stack>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ p: 2, border: "1px solid #e8ebf0", boxShadow: "none" }}>
            <Stack direction="row" spacing={1.5}>
              <CancelIcon sx={{ color: "#61a9b5" }} />
              <Box>
                <Typography variant="body2" color="text.secondary">
                  Rejected
                </Typography>
                <Typography variant="h6" fontWeight={700}>
                  {items.filter((x) => x.status === "Rejected").length}
                </Typography>
              </Box>
            </Stack>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ p: 2, border: "1px solid #e8ebf0", boxShadow: "none" }}>
            <Stack direction="row" spacing={1.5}>
              <RateReviewOutlinedIcon sx={{ color: "#61a9b5" }} />
              <Box>
                <Typography variant="body2" color="text.secondary">
                  Total Requests
                </Typography>
                <Typography variant="h6" fontWeight={700}>
                  {items.length}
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
          <Typography fontWeight={600}>Approval Requests</Typography>

          <Select
            size="small"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            sx={{ minWidth: 150 }}
          >
            <MenuItem value="All">All</MenuItem>
            <MenuItem value="Pending">Pending</MenuItem>
            <MenuItem value="Approved">Approved</MenuItem>
            <MenuItem value="Rejected">Rejected</MenuItem>
          </Select>
        </Stack>

        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>ID</TableCell>
                <TableCell>Design</TableCell>
                <TableCell>Project</TableCell>
                <TableCell>Type</TableCell>
                <TableCell>Submitted</TableCell>
                <TableCell>Reviewer</TableCell>
                <TableCell>Status</TableCell>
                <TableCell align="right">Actions</TableCell>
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
                  <TableCell>{item.type}</TableCell>
                  <TableCell>{item.submitted}</TableCell>
                  <TableCell>{item.reviewer}</TableCell>

                  <TableCell>
                    <Chip
                      size="small"
                      label={item.status}
                      color={
                        item.status === "Approved"
                          ? "success"
                          : item.status === "Rejected"
                          ? "error"
                          : "warning"
                      }
                    />
                  </TableCell>

                  <TableCell align="right">
                    <IconButton size="small">
                      <VisibilityIcon fontSize="small" />
                    </IconButton>

                    {item.status === "Pending" && (
                      <>
                        <Button
                          size="small"
                          color="success"
                          onClick={() =>
                            handleStatus(item.id, "Approved")
                          }
                        >
                          Approve
                        </Button>

                        <Button
                          size="small"
                          color="error"
                          onClick={() =>
                            handleStatus(item.id, "Rejected")
                          }
                        >
                          Reject
                        </Button>
                      </>
                    )}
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

export default Approvals;