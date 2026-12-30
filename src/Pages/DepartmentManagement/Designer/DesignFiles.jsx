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

import AddIcon from "@mui/icons-material/Add";
import FolderOutlinedIcon from "@mui/icons-material/FolderOutlined";
import ImageOutlinedIcon from "@mui/icons-material/ImageOutlined";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import CloudUploadOutlinedIcon from "@mui/icons-material/CloudUploadOutlined";
import VisibilityIcon from "@mui/icons-material/Visibility";
import DownloadIcon from "@mui/icons-material/Download";
import { useTablePagination } from "../../../UILibrary/data-display/useTablePagination";

const files = [
  {
    id: 1,
    name: "Dashboard Final UI",
    project: "POSITIIVPLUS",
    type: "Figma",
    size: "8.4 MB",
    updated: "14 Sep 2026",
    version: "v2.4",
    status: "Approved",
  },
  {
    id: 2,
    name: "Login Screen",
    project: "CRM Application",
    type: "Figma",
    size: "4.2 MB",
    updated: "13 Sep 2026",
    version: "v1.8",
    status: "Approved",
  },
  {
    id: 3,
    name: "Employee Dashboard",
    project: "HR Management",
    type: "Adobe XD",
    size: "6.7 MB",
    updated: "12 Sep 2026",
    version: "v1.3",
    status: "Review",
  },
  {
    id: 4,
    name: "Product Banner",
    project: "E-Commerce Platform",
    type: "PNG",
    size: "2.1 MB",
    updated: "11 Sep 2026",
    version: "v3.0",
    status: "Draft",
  },
];

const statusColor = {
  Approved: "success",
  Review: "warning",
  Draft: "default",
};

const DesignFiles = () => {
  const [filter, setFilter] = useState("All");

  const filteredFiles =
    filter === "All"
      ? files
      : files.filter((file) => file.status === filter);
  const { visibleRows, pagination } = useTablePagination(filteredFiles);

  return (
    <Box sx={{ p: { xs: 2, md: 3 }, background: "#f7f8fc", minHeight: "100vh" }}>
      <Stack
        direction={{ xs: "column", sm: "row" }}
        justifyContent="space-between"
        spacing={2}
      >
        <Box>
          <Typography variant="h5" fontWeight={700}>
            Design Files
          </Typography>

          <Typography variant="body2" color="text.secondary">
            Manage your design files and project assets
          </Typography>
        </Box>

        <Button
          variant="contained"
          startIcon={<CloudUploadOutlinedIcon />}
          sx={{
            background: "#61a9b5",
            "&:hover": { background: "#5599a5" },
          }}
        >
          Upload File
        </Button>
      </Stack>

      <Grid container spacing={2} sx={{ mt: 1 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ p: 2, border: "1px solid #e8ebf0", boxShadow: "none" }}>
            <Stack direction="row" spacing={1.5}>
              <FolderOutlinedIcon sx={{ color: "#61a9b5" }} />
              <Box>
                <Typography variant="body2" color="text.secondary">
                  Total Files
                </Typography>
                <Typography variant="h6" fontWeight={700}>
                  88
                </Typography>
              </Box>
            </Stack>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ p: 2, border: "1px solid #e8ebf0", boxShadow: "none" }}>
            <Stack direction="row" spacing={1.5}>
              <ImageOutlinedIcon sx={{ color: "#61a9b5" }} />
              <Box>
                <Typography variant="body2" color="text.secondary">
                  Design Assets
                </Typography>
                <Typography variant="h6" fontWeight={700}>
                  64
                </Typography>
              </Box>
            </Stack>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ p: 2, border: "1px solid #e8ebf0", boxShadow: "none" }}>
            <Stack direction="row" spacing={1.5}>
              <DescriptionOutlinedIcon sx={{ color: "#61a9b5" }} />
              <Box>
                <Typography variant="body2" color="text.secondary">
                  Project Files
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
              <CloudUploadOutlinedIcon sx={{ color: "#61a9b5" }} />
              <Box>
                <Typography variant="body2" color="text.secondary">
                  Uploaded This Month
                </Typography>
                <Typography variant="h6" fontWeight={700}>
                  17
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
          <Typography fontWeight={600}>My Design Files</Typography>

          <Select
            size="small"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            sx={{ minWidth: 150 }}
          >
            <MenuItem value="All">All Files</MenuItem>
            <MenuItem value="Approved">Approved</MenuItem>
            <MenuItem value="Review">Review</MenuItem>
            <MenuItem value="Draft">Draft</MenuItem>
          </Select>
        </Stack>

        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>File Name</TableCell>
                <TableCell>Project</TableCell>
                <TableCell>Type</TableCell>
                <TableCell>Version</TableCell>
                <TableCell>Size</TableCell>
                <TableCell>Last Updated</TableCell>
                <TableCell>Status</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {visibleRows.map((file) => (
                <TableRow key={file.id} hover>
                  <TableCell>
                    <Stack direction="row" spacing={1} alignItems="center">
                      <FolderOutlinedIcon
                        fontSize="small"
                        sx={{ color: "#61a9b5" }}
                      />

                      <Typography fontWeight={600}>
                        {file.name}
                      </Typography>
                    </Stack>
                  </TableCell>

                  <TableCell>{file.project}</TableCell>
                  <TableCell>{file.type}</TableCell>
                  <TableCell>{file.version}</TableCell>
                  <TableCell>{file.size}</TableCell>
                  <TableCell>{file.updated}</TableCell>

                  <TableCell>
                    <Chip
                      size="small"
                      label={file.status}
                      color={statusColor[file.status]}
                    />
                  </TableCell>

                  <TableCell align="right">
                    <IconButton size="small">
                      <VisibilityIcon fontSize="small" />
                    </IconButton>

                    <IconButton size="small">
                      <DownloadIcon fontSize="small" />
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

export default DesignFiles;