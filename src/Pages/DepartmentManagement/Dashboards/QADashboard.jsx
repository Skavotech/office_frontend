/* eslint-disable no-unused-vars */
import { useMemo, useState } from "react";

import {
  Box,
  Paper,
  Card,
  CardContent,
  Typography,
  Button,
  IconButton,
  Chip,
  Avatar,
  AvatarGroup,
  LinearProgress,
  Tabs,
  Tab,
  Divider,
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

import AddIcon from "@mui/icons-material/Add";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import BusinessIcon from "@mui/icons-material/Business";
import PeopleIcon from "@mui/icons-material/People";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import FollowTheSignsIcon from "@mui/icons-material/FollowTheSigns";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import CancelIcon from "@mui/icons-material/Cancel";
import CampaignIcon from "@mui/icons-material/Campaign";
import SearchOffIcon from "@mui/icons-material/SearchOff";
import ArticleIcon from "@mui/icons-material/Article";
import AdsClickIcon from "@mui/icons-material/AdsClick";
import PendingActionsIcon from "@mui/icons-material/PendingActions";
import CodeIcon from "@mui/icons-material/Code";
import SpeedIcon from "@mui/icons-material/Speed";
import TaskAltIcon from "@mui/icons-material/TaskAlt";
import RateReviewIcon from "@mui/icons-material/RateReview";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import BugReportIcon from "@mui/icons-material/BugReport";
import ScienceIcon from "@mui/icons-material/Science";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import BlockIcon from "@mui/icons-material/Block";
import RocketLaunchIcon from "@mui/icons-material/RocketLaunch";
import VisibilityIcon from "@mui/icons-material/Visibility";
import ExpandMoreRoundedIcon from "@mui/icons-material/ExpandMoreRounded";
import { qaStats, qaBugs, MetricCard, StatusChip, EmployeeAvatars, MetricRow, MiniStat, InfoListCard, ProgressRow, ReleaseCheck } from './dashboardShared';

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

export default function QADashboard() {
  const passRate = Math.round(
    (qaStats.passed / qaStats.executed) * 100
  );

  return (
    <Box>
      <Grid container spacing={2}>
        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="Test Cases"
            value={qaStats.testCases}
            subtitle="Total test cases"
            icon={<ScienceIcon />}
            iconBg="#eff6ff"
            iconColor="#2563eb"
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="Tests Executed"
            value={qaStats.executed}
            subtitle="Executed this cycle"
            icon={<TaskAltIcon />}
            iconBg="#f5f3ff"
            iconColor="#7c3aed"
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="Passed"
            value={qaStats.passed}
            subtitle={`${passRate}% pass rate`}
            icon={<CheckCircleIcon />}
            iconBg="#ecfdf5"
            iconColor="#059669"
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="Failed"
            value={qaStats.failed}
            subtitle="Needs attention"
            icon={<CancelIcon />}
            iconBg="#fef2f2"
            iconColor="#dc2626"
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="Blocked"
            value={qaStats.blocked}
            subtitle="Blocked test cases"
            icon={<BlockIcon />}
            iconBg="#fff7ed"
            iconColor="#ea580c"
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="Open Bugs"
            value={qaStats.openBugs}
            subtitle="Currently open"
            icon={<BugReportIcon />}
            iconBg="#fef2f2"
            iconColor="#dc2626"
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="Critical Bugs"
            value={qaStats.criticalBugs}
            subtitle="Require immediate action"
            icon={<WarningAmberIcon />}
            iconBg="#fef2f2"
            iconColor="#b91c1c"
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="Release Status"
            value="READY"
            subtitle="Release v2.4.0"
            icon={<RocketLaunchIcon />}
            iconBg="#ecfdf5"
            iconColor="#059669"
          />
        </Grid>
      </Grid>

      <Stack spacing={2} sx={{ mt: 2 }}>
        <SectionAccordion
          title="Test Execution"
          subtitle="Current test cycle"
        >
<CardContent sx={{ p: 0, "&:last-child": { pb: 0 } }}>
  <Stack spacing={1.2}>
    {[
      {
        label: "Passed",
        value: qaStats.passed,
        icon: <CheckCircleIcon />,
        iconBg: "#edf7f2",
        iconColor: "#2f7e5d",
      },
      {
        label: "Failed",
        value: qaStats.failed,
        icon: <CancelIcon />,
        iconBg: "#fef2f2",
        iconColor: "#dc2626",
      },
      {
        label: "Blocked",
        value: qaStats.blocked,
        icon: <BlockIcon />,
        iconBg: "#fff7ed",
        iconColor: "#ea580c",
      },
    ].map((item) => {
      const percentage =
        qaStats.executed > 0
          ? Math.round((item.value / qaStats.executed) * 100)
          : 0;

      return (
        <Box
          key={item.label}
          sx={{
            p: 1.5,
            borderRadius: 2.5,
            border: "1px solid #e3ebe6",
            background:
              "linear-gradient(135deg, #ffffff 0%, #f8fbf9 100%)",
            transition: "all .2s ease",
            "&:hover": {
              borderColor: "#cfe1d7",
              transform: "translateY(-1px)",
              boxShadow: "0 6px 16px rgba(27, 52, 39, .06)",
            },
          }}
        >
          {/* Header */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 2,
            }}
          >
            <Stack
              direction="row"
              alignItems="center"
              spacing={1.2}
            >
              <Box
                sx={{
                  width: 34,
                  height: 34,
                  borderRadius: 2,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  backgroundColor: item.iconBg,
                  color: item.iconColor,
                  "& svg": {
                    fontSize: 18,
                  },
                }}
              >
                {item.icon}
              </Box>

              <Typography
                sx={{
                  color: "#53655e",
                  fontSize: 11.5,
                  fontWeight: 700,
                }}
              >
                {item.label}
              </Typography>
            </Stack>

            <Stack
              direction="row"
              alignItems="baseline"
              spacing={0.6}
            >
              <Typography
                sx={{
                  color: "#293a35",
                  fontSize: 17,
                  fontWeight: 800,
                }}
              >
                {item.value}
              </Typography>

              <Typography
                sx={{
                  color: "#94a19b",
                  fontSize: 9.5,
                  fontWeight: 600,
                }}
              >
                / {qaStats.executed}
              </Typography>

              <Typography
                sx={{
                  ml: 0.5,
                  color: item.iconColor,
                  fontSize: 10,
                  fontWeight: 800,
                }}
              >
                {percentage}%
              </Typography>
            </Stack>
          </Box>

          {/* Progress */}
          <Box
            sx={{
              mt: 1.2,
              height: 6,
              borderRadius: 10,
              backgroundColor: "#e8f0ec",
              overflow: "hidden",
            }}
          >
            <Box
              sx={{
                width: `${percentage}%`,
                height: "100%",
                borderRadius: 10,
                backgroundColor: item.iconColor,
                transition: "width .3s ease",
              }}
            />
          </Box>
        </Box>
      );
    })}

    {/* Pending Execution */}
    <Box
      sx={{
        mt: 0.5,
        p: 1.5,
        borderRadius: 2.5,
        border: "1px dashed #cfe1d7",
        background:
          "linear-gradient(135deg, #f4faf7 0%, #ffffff 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <Stack direction="row" alignItems="center" spacing={1.2}>
        <Box
          sx={{
            width: 34,
            height: 34,
            borderRadius: 2,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "#f1f5f3",
            color: "#6f8179",
          }}
        >
          <PendingActionsIcon sx={{ fontSize: 18 }} />
        </Box>

        <Box>
          <Typography
            sx={{
              color: "#53655e",
              fontSize: 11.5,
              fontWeight: 700,
            }}
          >
            Pending Execution
          </Typography>

          <Typography
            sx={{
              mt: 0.2,
              color: "#94a19b",
              fontSize: 9.5,
            }}
          >
            Test cases remaining
          </Typography>
        </Box>
      </Stack>

      <Box
        sx={{
          minWidth: 42,
          height: 30,
          px: 1,
          borderRadius: 1.8,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#edf7f2",
          color: "#2f7e5d",
          fontSize: 14,
          fontWeight: 800,
        }}
      >
        {qaStats.testCases - qaStats.executed}
      </Box>
    </Box>
  </Stack>
</CardContent>
        </SectionAccordion>

        <SectionAccordion
          title="Bug Summary"
          subtitle="Current bug distribution"
        >
          <CardContent sx={{ p: 0, "&:last-child": { pb: 0 } }}>
            {/* Bug Severity Summary */}
            <Grid container spacing={1.5}>
              {[
                {
                  label: "Critical",
                  value: "4",
                  bg: "#fef2f2",
                  color: "#dc2626",
                  border: "#fecaca",
                },
                {
                  label: "High",
                  value: "9",
                  bg: "#fff7ed",
                  color: "#ea580c",
                  border: "#fed7aa",
                },
                {
                  label: "Medium",
                  value: "10",
                  bg: "#fffbeb",
                  color: "#d97706",
                  border: "#fde68a",
                },
                {
                  label: "Low",
                  value: "4",
                  bg: "#edf7f2",
                  color: "#2f7e5d",
                  border: "#cfe1d7",
                },
              ].map((item) => (
                <Grid item xs={6} md={3} key={item.label}>
                  <Box
                    sx={{
                      p: 1.5,
                      borderRadius: 2.5,
                      border: `1px solid ${item.border}`,
                      background: `linear-gradient(135deg, ${item.bg} 0%, #ffffff 100%)`,
                      transition: "all .2s ease",
                      "&:hover": {
                        transform: "translateY(-2px)",
                        boxShadow: "0 6px 16px rgba(27, 52, 39, .06)",
                      },
                    }}
                  >
                    <Typography
                      sx={{
                        color: "#7b8c85",
                        fontSize: 10,
                        fontWeight: 700,
                        textTransform: "uppercase",
                        letterSpacing: ".04em",
                      }}
                    >
                      {item.label}
                    </Typography>

                    <Typography
                      sx={{
                        mt: 0.4,
                        color: item.color,
                        fontSize: 23,
                        fontWeight: 800,
                        lineHeight: 1,
                      }}
                    >
                      {item.value}
                    </Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>

            {/* Release Readiness */}
            <Box
              sx={{
                mt: 2,
                p: 2,
                borderRadius: 2.5,
                border: "1px solid #dcebe3",
                background:
                  "linear-gradient(135deg, #f2faf6 0%, #ffffff 75%)",
              }}
            >
              {/* Release Header */}
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 2,
                  mb: 1.8,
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
                    Release v2.4.0
                  </Typography>

                  <Typography
                    sx={{
                      mt: 0.25,
                      color: "#899791",
                      fontSize: 10.5,
                    }}
                  >
                    Release readiness checklist
                  </Typography>
                </Box>

                <Box
                  sx={{
                    px: 1.2,
                    py: 0.6,
                    borderRadius: 2,
                    backgroundColor: "#fff7ed",
                    color: "#ea580c",
                    fontSize: 10,
                    fontWeight: 800,
                    whiteSpace: "nowrap",
                  }}
                >
                  3 / 4 Complete
                </Box>
              </Box>

              {/* Progress */}
              <Box sx={{ mb: 2 }}>
                <Box
                  sx={{
                    height: 7,
                    borderRadius: 10,
                    backgroundColor: "#e8f0ec",
                    overflow: "hidden",
                  }}
                >
                  <Box
                    sx={{
                      width: "75%",
                      height: "100%",
                      borderRadius: 10,
                      background:
                        "linear-gradient(90deg, #5b9f7f 0%, #2f7e5d 100%)",
                    }}
                  />
                </Box>
              </Box>

              {/* Release Checks */}
              <Stack spacing={1}>
                {[
                  { label: "Development", completed: true },
                  { label: "Code Review", completed: true },
                  { label: "Regression Testing", completed: true },
                  { label: "Critical Bugs", completed: false },
                ].map((item) => (
                  <Box
                    key={item.label}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      p: 1.15,
                      borderRadius: 2,
                      border: "1px solid #e3ebe6",
                      backgroundColor: "#ffffff",
                    }}
                  >
                    <Stack direction="row" alignItems="center" spacing={1.1}>
                      <Box
                        sx={{
                          width: 30,
                          height: 30,
                          borderRadius: "50%",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          backgroundColor: item.completed
                            ? "#edf7f2"
                            : "#fef2f2",
                          color: item.completed
                            ? "#2f7e5d"
                            : "#dc2626",
                        }}
                      >
                        {item.completed ? (
                          <CheckCircleIcon sx={{ fontSize: 18 }} />
                        ) : (
                          <WarningAmberIcon sx={{ fontSize: 18 }} />
                        )}
                      </Box>

                      <Typography
                        sx={{
                          color: "#53655e",
                          fontSize: 11.5,
                          fontWeight: 700,
                        }}
                      >
                        {item.label}
                      </Typography>
                    </Stack>

                    <Typography
                      sx={{
                        fontSize: 10,
                        fontWeight: 800,
                        color: item.completed ? "#2f7e5d" : "#dc2626",
                      }}
                    >
                      {item.completed ? "Completed" : "Pending"}
                    </Typography>
                  </Box>
                ))}
              </Stack>
            </Box>
          </CardContent>
        </SectionAccordion>

        <SectionAccordion
          title="Open Bugs"
          subtitle="Bugs requiring QA and development attention"
        >
        <CardContent sx={{ p: 0, "&:last-child": { pb: 0 } }}>
          <TableContainer
            sx={{
              border: "1px solid #e3ebe6",
              borderRadius: 2.5,
              overflow: "hidden",
              backgroundColor: "#ffffff",
            }}
          >
            <Table
              sx={{
                minWidth: 700,
                "& .MuiTableCell-root": {
                  borderColor: "#edf2ef",
                },
              }}
            >
              <TableHead>
                <TableRow
                  sx={{
                    background:
                      "linear-gradient(135deg, #f2faf6 0%, #f8fbf9 100%)",
                  }}
                >
                  {[
                    "Bug",
                    "Severity",
                    "Assigned To",
                    "Status",
                    "Action",
                  ].map((heading) => (
                    <TableCell
                      key={heading}
                      sx={{
                        py: 1.4,
                        px: 1.8,
                        color: "#66776f",
                        fontSize: 10.5,
                        fontWeight: 800,
                        textTransform: "uppercase",
                        letterSpacing: ".04em",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {heading}
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>

              <TableBody>
                {qaBugs.map((bug) => (
                  <TableRow
                    key={bug.id}
                    hover
                    sx={{
                      transition: "background-color .2s ease",
                      "&:hover": {
                        backgroundColor: "#f8fcfa",
                      },
                      "&:last-child td": {
                        borderBottom: 0,
                      },
                    }}
                  >
                    {/* Bug */}
                    <TableCell sx={{ px: 1.8, py: 1.5 }}>
                      <Box>
                        <Typography
                          sx={{
                            color: "#293a35",
                            fontSize: 12.5,
                            fontWeight: 700,
                            lineHeight: 1.4,
                          }}
                        >
                          {bug.title}
                        </Typography>

                        <Typography
                          sx={{
                            mt: 0.25,
                            color: "#9aa8a2",
                            fontSize: 9.5,
                          }}
                        >
                          Bug #{bug.id}
                        </Typography>
                      </Box>
                    </TableCell>

                    {/* Severity */}
                    <TableCell sx={{ px: 1.8 }}>
                      <StatusChip status={bug.severity} />
                    </TableCell>

                    {/* Assigned To */}
                    <TableCell sx={{ px: 1.8 }}>
                      <Stack
                        direction="row"
                        alignItems="center"
                        spacing={1}
                      >
                        <Box
                          sx={{
                            width: 30,
                            height: 30,
                            borderRadius: "50%",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            backgroundColor: "#edf7f2",
                            color: "#2f7e5d",
                            fontSize: 11,
                            fontWeight: 800,
                            flexShrink: 0,
                          }}
                        >
                          {bug.assigned?.charAt(0)?.toUpperCase() || "?"}
                        </Box>

                        <Typography
                          sx={{
                            color: "#53655e",
                            fontSize: 11,
                            fontWeight: 600,
                            whiteSpace: "nowrap",
                          }}
                        >
                          {bug.assigned}
                        </Typography>
                      </Stack>
                    </TableCell>

                    {/* Status */}
                    <TableCell sx={{ px: 1.8 }}>
                      <StatusChip status={bug.status} />
                    </TableCell>

                    {/* Action */}
                    <TableCell sx={{ px: 1.8 }}>
                      <IconButton
                        size="small"
                        sx={{
                          width: 32,
                          height: 32,
                          borderRadius: 1.8,
                          border: "1px solid #dcebe3",
                          backgroundColor: "#f4faf7",
                          color: "#2f7e5d",
                          transition: "all .2s ease",
                          "&:hover": {
                            backgroundColor: "#edf7f2",
                            borderColor: "#bcd8ca",
                            transform: "translateY(-1px)",
                          },
                        }}
                      >
                        <VisibilityIcon sx={{ fontSize: 17 }} />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
        </SectionAccordion>
      </Stack>
    </Box>
  );
}
