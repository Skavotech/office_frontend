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
} from "@mui/material";

import DesignServicesOutlinedIcon from "@mui/icons-material/DesignServicesOutlined";
import PhoneIphoneIcon from "@mui/icons-material/PhoneIphone";
import DesktopWindowsIcon from "@mui/icons-material/DesktopWindows";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import VisibilityIcon from "@mui/icons-material/Visibility";
import { useTablePagination } from "../../../UILibrary/data-display/useTablePagination";

const designs = [
  {
    id: "UX-101",
    title: "Employee Dashboard",
    project: "HR Management",
    platform: "Web",
    screens: 18,
    completed: 15,
    progress: 83,
    status: "In Progress",
  },
  {
    id: "UX-102",
    title: "CRM Mobile Screens",
    project: "CRM Application",
    platform: "Mobile",
    screens: 14,
    completed: 14,
    progress: 100,
    status: "Completed",
  },
  {
    id: "UX-103",
    title: "E-Commerce Product Flow",
    project: "E-Commerce Platform",
    platform: "Web",
    screens: 22,
    completed: 10,
    progress: 45,
    status: "In Progress",
  },
  {
    id: "UX-104",
    title: "Checkout Experience",
    project: "E-Commerce Platform",
    platform: "Mobile",
    screens: 12,
    completed: 4,
    progress: 33,
    status: "Draft",
  },
];

const UIUX = () => {
  const [filter, setFilter] = useState("All");

  const filteredDesigns =
    filter === "All"
      ? designs
      : designs.filter((item) => item.status === filter);
  const { visibleRows, pagination } = useTablePagination(filteredDesigns);

  return (
    <Box sx={{ p: { xs: 2, md: 3 }, background: "#f7f8fc", minHeight: "100vh" }}>
      <Typography variant="h5" fontWeight={700}>
        UI / UX
      </Typography>

      <Typography variant="body2" color="text.secondary">
        Manage UI/UX design work, screens and user experiences
      </Typography>

      <Grid container spacing={2} sx={{ mt: 1 }}>
        {[
          ["Active Designs", "12", <DesignServicesOutlinedIcon />],
          ["Web Screens", "86", <DesktopWindowsIcon />],
          ["Mobile Screens", "42", <PhoneIphoneIcon />],
          ["Completed", "58", <CheckCircleIcon />],
        ].map(([title, value, icon]) => (
          <Grid item xs={12} sm={6} md={3} key={title}>
            <Card
              sx={{
                p: 2,
                border: "1px solid #e8ebf0",
                boxShadow: "none",
                borderRadius: 2,
              }}
            >
              <Stack direction="row" spacing={1.5} alignItems="center">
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
          <Typography fontWeight={600}>UI / UX Projects</Typography>

          <Select
            size="small"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            sx={{ minWidth: 150 }}
          >
            <MenuItem value="All">All</MenuItem>
            <MenuItem value="Draft">Draft</MenuItem>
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
                <TableCell>Platform</TableCell>
                <TableCell>Screens</TableCell>
                <TableCell>Progress</TableCell>
                <TableCell>Status</TableCell>
                <TableCell align="right">Action</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {visibleRows.map((design) => (
                <TableRow key={design.id} hover>
                  <TableCell>{design.id}</TableCell>

                  <TableCell>
                    <Typography fontWeight={600}>
                      {design.title}
                    </Typography>
                  </TableCell>

                  <TableCell>{design.project}</TableCell>

                  <TableCell>
                    <Chip
                      size="small"
                      icon={
                        design.platform === "Web" ? (
                          <DesktopWindowsIcon />
                        ) : (
                          <PhoneIphoneIcon />
                        )
                      }
                      label={design.platform}
                    />
                  </TableCell>

                  <TableCell>
                    {design.completed}/{design.screens}
                  </TableCell>

                  <TableCell sx={{ minWidth: 150 }}>
                    <Stack direction="row" spacing={1} alignItems="center">
                      <LinearProgress
                        variant="determinate"
                        value={design.progress}
                        sx={{ flex: 1, height: 6 }}
                      />

                      <Typography variant="caption">
                        {design.progress}%
                      </Typography>
                    </Stack>
                  </TableCell>

                  <TableCell>
                    <Chip
                      size="small"
                      label={design.status}
                      color={
                        design.status === "Completed"
                          ? "success"
                          : design.status === "In Progress"
                          ? "info"
                          : "default"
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

export default UIUX;