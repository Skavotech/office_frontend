/* eslint-disable no-unused-vars */
import { useMemo, useState } from "react";

import {
  Box,
  Paper,
  Card,
  CardContent,
  Typography,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Stack,
  Grid,
  Tooltip,
  Accordion,
  AccordionDetails,
  AccordionSummary,
} from "@mui/material";

import BusinessIcon from "@mui/icons-material/Business";
import CodeIcon from "@mui/icons-material/Code";
import SpeedIcon from "@mui/icons-material/Speed";
import TaskAltIcon from "@mui/icons-material/TaskAlt";
import RateReviewIcon from "@mui/icons-material/RateReview";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import BugReportIcon from "@mui/icons-material/BugReport";
import ScienceIcon from "@mui/icons-material/Science";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import BlockIcon from "@mui/icons-material/Block";
import { developmentProjects, codeReviews, delayedTasks, qaStats, qaBugs, hrRecruitment, cardSx, MetricCard, SectionHeader, StatusChip, EmployeeAvatars, MetricRow, MiniStat, InfoListCard, ProgressRow, ReleaseCheck } from './dashboardShared';

import ExpandMoreRoundedIcon from "@mui/icons-material/ExpandMoreRounded";

function SectionAccordion({ title, subtitle, children }) {
  return (
    <Accordion
      defaultExpanded
      disableGutters
      sx={{
        overflow: "hidden",
        borderRadius: 3,
        border: "1px solid #dcebe3",
        backgroundColor: "#f8fbf9",
        boxShadow: "0 8px 24px rgba(27, 52, 39, .05)",
        "&:before": {
          display: "none",
        },
        "&.Mui-expanded": {
          margin: 0,
        },
      }}
    >
      <AccordionSummary
        expandIcon={<ExpandMoreRoundedIcon />}
        sx={{
          minHeight: 62,
          px: { xs: 2, sm: 2.5 },
          background:
            "linear-gradient(135deg, #f2faf6 0%, #ffffff 78%)",

          "&.Mui-expanded": {
            minHeight: 62,
          },

          "& .MuiAccordionSummary-content": {
            my: 1.2,
          },

          "& .MuiAccordionSummary-content.Mui-expanded": {
            my: 1.2,
          },
        }}
      >
        <Box>
          <Typography
            sx={{
              color: "#293a35",
              fontSize: 14,
              fontWeight: 800,
            }}
          >
            {title}
          </Typography>

          <Typography
            sx={{
              mt: 0.2,
              color: "#899791",
              fontSize: 10.5,
            }}
          >
            {subtitle}
          </Typography>
        </Box>
      </AccordionSummary>

      <AccordionDetails
        sx={{
          p: { xs: 1.5, sm: 2 },
          backgroundColor: "#fff",
        }}
      >
        {children}
      </AccordionDetails>
    </Accordion>
  );
}


export default function DevelopmentDashboard() {
  return (
    <Box>
      <Grid container spacing={2}>
        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="Active Projects"
            value="8"
            subtitle="Currently running"
            icon={<BusinessIcon />}
            iconBg="#eff6ff"
            iconColor="#2563eb"
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="Development Tasks"
            value="124"
            subtitle="Assigned tasks"
            icon={<CodeIcon />}
            iconBg="#f5f3ff"
            iconColor="#7c3aed"
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="Active Sprints"
            value="5"
            subtitle="Current sprint cycles"
            icon={<SpeedIcon />}
            iconBg="#fff7ed"
            iconColor="#ea580c"
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="Completed Tasks"
            value="87"
            subtitle="This month"
            icon={<TaskAltIcon />}
            iconBg="#ecfdf5"
            iconColor="#059669"
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="Pending Code Reviews"
            value="12"
            subtitle="Need senior review"
            icon={<RateReviewIcon />}
            iconBg="#fff7ed"
            iconColor="#ea580c"
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="Approved Reviews"
            value="46"
            subtitle="Approved PRs"
            icon={<CheckCircleIcon />}
            iconBg="#ecfdf5"
            iconColor="#059669"
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="Delayed Tasks"
            value="9"
            subtitle="Past deadline"
            icon={<WarningAmberIcon />}
            iconBg="#fef2f2"
            iconColor="#dc2626"
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="Blocked Tasks"
            value="4"
            subtitle="Need attention"
            icon={<BlockIcon />}
            iconBg="#fef2f2"
            iconColor="#dc2626"
          />
        </Grid>
      </Grid>

{/* ==================== DEVELOPMENT DETAILS ==================== */}

<Stack spacing={2} sx={{ mt: 2 }}>

  {/* Active Projects */}
  <SectionAccordion
    title="Active Projects"
    subtitle="Development project progress"
  >
    <CardContent
      sx={{
        p: 0,
        "&:last-child": {
          pb: 0,
        },
      }}
    >
      <Stack spacing={1.8}>
        {developmentProjects.map((project) => (
          <Box key={project.project}>
            <Stack
              direction="row"
              alignItems="center"
              justifyContent="space-between"
              sx={{ mb: 0.8 }}
            >
              <Typography
                sx={{
                  fontWeight: 700,
                  color: "#263a32",
                  fontSize: 13,
                }}
              >
                {project.project}
              </Typography>

              <Typography
                sx={{
                  fontWeight: 800,
                  color: "#2f7e5d",
                  fontSize: 13,
                }}
              >
                {project.progress}%
              </Typography>
            </Stack>

            <Box
              sx={{
                height: 9,
                borderRadius: 10,
                backgroundColor: "#edf2ef",
                overflow: "hidden",
              }}
            >
              <Box
                sx={{
                  width: `${Math.min(project.progress, 100)}%`,
                  height: "100%",
                  borderRadius: 10,
                  background:
                    "linear-gradient(90deg, #2f7e5d, #65a985)",
                  transition: "width .4s ease",
                }}
              />
            </Box>

            <Stack
              direction="row"
              alignItems="center"
              justifyContent="space-between"
              sx={{ mt: 0.7 }}
            >
              <Typography
                variant="caption"
                sx={{
                  color: "#91a099",
                  fontSize: 10.5,
                }}
              >
                {project.completed}/{project.tasks} tasks completed
              </Typography>

              <StatusChip status={project.status} />
            </Stack>
          </Box>
        ))}
      </Stack>
    </CardContent>
  </SectionAccordion>


  {/* Current Sprint */}
  <SectionAccordion
    title="Current Sprint"
    subtitle="Sprint progress and task status"
  >
    <CardContent
      sx={{
        p: 0,
        "&:last-child": {
          pb: 0,
        },
      }}
    >
      <Stack spacing={2}>

        <Box>
          <Typography
            sx={{
              color: "#263a32",
              fontSize: 13,
              fontWeight: 700,
            }}
          >
            Authentication & Checkout
          </Typography>

          <Typography
            variant="caption"
            sx={{
              color: "#91a099",
              fontSize: 10.5,
            }}
          >
            01 Sep 2026 → 14 Sep 2026
          </Typography>
        </Box>

        <Box>
          <Stack
            direction="row"
            justifyContent="space-between"
            sx={{ mb: 0.7 }}
          >
            <Typography
              sx={{
                color: "#7b8d85",
                fontSize: 10.5,
              }}
            >
              Sprint Progress
            </Typography>

            <Typography
              sx={{
                color: "#2f7e5d",
                fontSize: 12,
                fontWeight: 800,
              }}
            >
              67%
            </Typography>
          </Stack>

          <Box
            sx={{
              height: 9,
              borderRadius: 10,
              backgroundColor: "#edf2ef",
              overflow: "hidden",
            }}
          >
            <Box
              sx={{
                width: "67%",
                height: "100%",
                borderRadius: 10,
                background:
                  "linear-gradient(90deg, #2f7e5d, #65a985)",
              }}
            />
          </Box>
        </Box>

        <Grid container spacing={1.5}>
          <Grid item xs={12} sm={4}>
            <MiniStat label="Tasks" value="24" />
          </Grid>

          <Grid item xs={12} sm={4}>
            <MiniStat label="Completed" value="16" />
          </Grid>

          <Grid item xs={12} sm={4}>
            <MiniStat label="Blocked" value="2" />
          </Grid>
        </Grid>

      </Stack>
    </CardContent>
  </SectionAccordion>


  {/* Code Review Status */}
  <SectionAccordion
    title="Code Review Status"
    subtitle="Reviews handled by senior developers"
  >
    <CardContent
      sx={{
        p: 0,
        "&:last-child": {
          pb: 0,
        },
      }}
    >
      <TableContainer
        sx={{
          overflowX: "auto",
          border: "1px solid #e9efec",
          borderRadius: 2.5,
        }}
      >
        <Table
          size="small"
          sx={{
            minWidth: 650,
          }}
        >
          <TableHead>
            <TableRow
              sx={{
                backgroundColor: "#f8faf9",
              }}
            >
              {[
                "Developer",
                "Pending",
                "Approved",
                "Changes Requested",
              ].map((header) => (
                <TableCell
                  key={header}
                  sx={{
                    py: 1.3,
                    borderBottom: "1px solid #e9efec",
                  }}
                >
                  <Typography
                    sx={{
                      color: "#708078",
                      fontSize: 10,
                      fontWeight: 700,
                      letterSpacing: ".055em",
                      textTransform: "uppercase",
                    }}
                  >
                    {header}
                  </Typography>
                </TableCell>
              ))}
            </TableRow>
          </TableHead>

          <TableBody>
            {codeReviews.map((row) => (
              <TableRow
                key={row.developer}
                hover
                sx={{
                  "&:hover": {
                    backgroundColor: "#fbfdfc",
                  },
                  "&:last-child td": {
                    borderBottom: 0,
                  },
                }}
              >
                <TableCell
                  sx={{
                    py: 1.4,
                  }}
                >
                  <Typography
                    sx={{
                      color: "#293b34",
                      fontSize: 12,
                      fontWeight: 700,
                    }}
                  >
                    {row.developer}
                  </Typography>
                </TableCell>

                <TableCell>
                  <Chip
                    label={row.pending}
                    size="small"
                    color="warning"
                    sx={{
                      fontWeight: 700,
                    }}
                  />
                </TableCell>

                <TableCell>
                  <Chip
                    label={row.approved}
                    size="small"
                    color="success"
                    sx={{
                      fontWeight: 700,
                    }}
                  />
                </TableCell>

                <TableCell>
                  <Chip
                    label={row.changes}
                    size="small"
                    color="error"
                    sx={{
                      fontWeight: 700,
                    }}
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </CardContent>
  </SectionAccordion>


  {/* Delayed Tasks */}
  <SectionAccordion
    title="Delayed Tasks"
    subtitle="Tasks past their deadline"
  >
    <CardContent
      sx={{
        p: 0,
        "&:last-child": {
          pb: 0,
        },
      }}
    >
      <Stack spacing={1.2}>
        {delayedTasks.map((task) => (
          <Box
            key={task.task}
            sx={{
              px: 1.5,
              py: 1.2,
              borderRadius: 2,
              border: "1px solid #e9efec",
              backgroundColor: "#fff",
              transition: "all .2s ease",

              "&:hover": {
                borderColor: "#c9ded2",
                backgroundColor: "#f9fcfa",
                transform: "translateY(-1px)",
              },
            }}
          >
            <Stack
              direction="row"
              alignItems="center"
              justifyContent="space-between"
              spacing={2}
            >
              <Box sx={{ minWidth: 0 }}>
                <Typography
                  sx={{
                    color: "#293b34",
                    fontSize: 12,
                    fontWeight: 700,
                  }}
                >
                  {task.task}
                </Typography>

                <Typography
                  sx={{
                    mt: 0.25,
                    color: "#929f99",
                    fontSize: 10.5,
                  }}
                >
                  {task.developer} • Due {task.dueDate}
                </Typography>
              </Box>

              <Chip
                label={task.delay}
                size="small"
                color="error"
                sx={{
                  fontWeight: 700,
                  flexShrink: 0,
                }}
              />
            </Stack>
          </Box>
        ))}
      </Stack>
    </CardContent>
  </SectionAccordion>

</Stack>

    </Box>
  );
}
