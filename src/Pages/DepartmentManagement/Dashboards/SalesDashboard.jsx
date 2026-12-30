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
import EventAvailableIcon from "@mui/icons-material/EventAvailable";
import EventBusyIcon from "@mui/icons-material/EventBusy";
import PersonSearchIcon from "@mui/icons-material/PersonSearch";
import HowToRegIcon from "@mui/icons-material/HowToReg";
import GroupsOutlinedIcon from "@mui/icons-material/GroupsOutlined";
import GroupsIcon from "@mui/icons-material/Groups";
import VisibilityIcon from "@mui/icons-material/Visibility";
import EditIcon from "@mui/icons-material/Edit";
import CloseIcon from "@mui/icons-material/Close";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
} from "@mui/material";
import ExpandMoreRoundedIcon from "@mui/icons-material/ExpandMoreRounded";
import { employees, salesFunnel, salesTracker, campaigns, developmentProjects, codeReviews, delayedTasks, qaStats, qaBugs, hrRecruitment, cardSx, MetricCard, SectionHeader, StatusChip, EmployeeAvatars, MetricRow, MiniStat, InfoListCard, ProgressRow, ReleaseCheck } from './dashboardShared';
import { useTablePagination } from "../../../UILibrary/data-display/useTablePagination";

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
        "&:before": { display: "none" },
        "&.Mui-expanded": { margin: 0 },
      }}
    >
      <AccordionSummary
        expandIcon={<ExpandMoreRoundedIcon />}
        sx={{
          minHeight: 62,
          px: { xs: 2, sm: 2.5 },
          background: "linear-gradient(135deg, #f2faf6 0%, #ffffff 78%)",
          "&.Mui-expanded": { minHeight: 62 },
          "& .MuiAccordionSummary-content": { my: 1.2 },
          "& .MuiAccordionSummary-content.Mui-expanded": { my: 1.2 },
        }}
      >
        <Box>
          <Typography sx={{ color: "#293a35", fontSize: 14, fontWeight: 800 }}>
            {title}
          </Typography>
          <Typography sx={{ mt: 0.2, color: "#899791", fontSize: 10.5 }}>
            {subtitle}
          </Typography>
        </Box>
      </AccordionSummary>
      <AccordionDetails sx={{ p: { xs: 1.5, sm: 2 }, backgroundColor: "#fff" }}>
        {children}
      </AccordionDetails>
    </Accordion>
  );
}

export default function SalesDashboard() {
  const { visibleRows, pagination } = useTablePagination(salesTracker);

  return (
    <Box>
      <Grid container spacing={2}>
        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="Total Leads"
            value="248"
            subtitle="+12.5% this month"
            icon={<PeopleIcon />}
            iconBg="#e8f0fe"
            iconColor="#2563eb"
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="New Leads"
            value="42"
            subtitle="This month"
            icon={<PersonAddIcon />}
            iconBg="#ecfdf5"
            iconColor="#059669"
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="Follow Ups"
            value="31"
            subtitle="Due today"
            icon={<FollowTheSignsIcon />}
            iconBg="#fff7ed"
            iconColor="#ea580c"
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="Opportunities"
            value="46"
            subtitle="Active opportunities"
            icon={<TrendingUpIcon />}
            iconBg="#f5f3ff"
            iconColor="#7c3aed"
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="Proposals"
            value="28"
            subtitle="Sent to clients"
            icon={<ArticleIcon />}
            iconBg="#eff6ff"
            iconColor="#2563eb"
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="Won Deals"
            value="18"
            subtitle="This month"
            icon={<EmojiEventsIcon />}
            iconBg="#ecfdf5"
            iconColor="#059669"
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="Lost Deals"
            value="7"
            subtitle="This month"
            icon={<CancelIcon />}
            iconBg="#fef2f2"
            iconColor="#dc2626"
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="Revenue"
            value="â‚¹12.4L"
            subtitle="Current month"
            icon={<AttachMoneyIcon />}
            iconBg="#ecfdf5"
            iconColor="#059669"
          />
        </Grid>
      </Grid>

      <Stack spacing={2} sx={{ mt: 2 }}>
        <SectionAccordion title="Sales Funnel" subtitle="Lead conversion pipeline">
<CardContent sx={{ p: 0, "&:last-child": { pb: 0 } }}>
  <Stack spacing={1.8}>
    {salesFunnel.map((item, index) => {
      const percentage =
        salesFunnel[0].value > 0
          ? (item.value / salesFunnel[0].value) * 100
          : 0;

      const conversion =
        index < salesFunnel.length - 1 && item.value > 0
          ? Math.round(
              (salesFunnel[index + 1].value / item.value) * 100
            )
          : 0;

      return (
        <Box key={item.name}>
          {/* Stage Header */}
          <Stack
            direction="row"
            alignItems="center"
            justifyContent="space-between"
            sx={{ mb: 0.8 }}
          >
            <Stack
              direction="row"
              spacing={1}
              alignItems="center"
              sx={{ minWidth: 0 }}
            >
              {/* Stage Number */}
              <Box
                sx={{
                  width: 28,
                  height: 28,
                  borderRadius: "9px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  backgroundColor:
                    index === 0 ? "#e8f5ee" : "#f3f7f5",
                  color:
                    index === 0 ? "#2f7e5d" : "#71857b",
                  fontSize: 11,
                  fontWeight: 800,
                  flexShrink: 0,
                }}
              >
                {index + 1}
              </Box>

              <Box sx={{ minWidth: 0 }}>
                <Typography
                  variant="body2"
                  sx={{
                    fontWeight: 700,
                    color: "#263a32",
                    lineHeight: 1.2,
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                >
                  {item.name}
                </Typography>

                <Typography
                  variant="caption"
                  sx={{
                    color: "#91a099",
                    fontSize: 10,
                  }}
                >
                  {Math.round(percentage)}% of total leads
                </Typography>
              </Box>
            </Stack>

            {/* Value */}
            <Box
              sx={{
                px: 1.2,
                py: 0.45,
                borderRadius: 1.5,
                backgroundColor: "#f5f8f6",
                border: "1px solid #e4ece7",
                flexShrink: 0,
              }}
            >
              <Typography
                variant="body2"
                sx={{
                  fontWeight: 800,
                  color: "#263a32",
                  fontSize: 13,
                }}
              >
                {item.value}
              </Typography>
            </Box>
          </Stack>

          {/* Progress */}
          <Box
            sx={{
              position: "relative",
              height: 9,
              borderRadius: 10,
              backgroundColor: "#edf2ef",
              overflow: "hidden",
            }}
          >
            <Box
              sx={{
                width: `${Math.min(percentage, 100)}%`,
                height: "100%",
                borderRadius: 10,
                background:
                  index === 0
                    ? "linear-gradient(90deg, #2f7e5d, #65a985)"
                    : "linear-gradient(90deg, #6ca78b, #9ac5ad)",
                transition: "width .4s ease",
              }}
            />
          </Box>

          {/* Conversion */}
          {index < salesFunnel.length - 1 && (
            <Stack
              direction="row"
              alignItems="center"
              spacing={0.6}
              sx={{ mt: 0.65, ml: 4.5 }}
            >
              <Box
                sx={{
                  width: 5,
                  height: 5,
                  borderRadius: "50%",
                  backgroundColor: "#8ebaa3",
                }}
              />

              <Typography
                variant="caption"
                sx={{
                  color: "#7f9189",
                  fontSize: 10.5,
                }}
              >
                Conversion to next stage
              </Typography>

              <Typography
                variant="caption"
                sx={{
                  fontWeight: 800,
                  color: "#2f7e5d",
                  fontSize: 10.5,
                }}
              >
                {conversion}%
              </Typography>
            </Stack>
          )}
        </Box>
      );
    })}
  </Stack>
</CardContent>

          </SectionAccordion>

        <SectionAccordion title="Sales Performance" subtitle="Current month">
<CardContent sx={{ p: 0, "&:last-child": { pb: 0 } }}>
  <Stack spacing={1.5}>
    {/* Target Achievement */}
    <Box
      sx={{
        p: 1.8,
        borderRadius: 2.5,
        background:
          "linear-gradient(135deg, #f3faf6 0%, #eaf5ef 100%)",
        border: "1px solid #dcebe2",
      }}
    >
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        sx={{ mb: 1 }}
      >
        <Box>
          <Typography
            sx={{
              fontSize: 12,
              fontWeight: 700,
              color: "#496258",
            }}
          >
            Target Achievement
          </Typography>

          <Typography
            sx={{
              fontSize: 10,
              color: "#8a9b94",
              mt: 0.25,
            }}
          >
            Current performance against target
          </Typography>
        </Box>

        <Typography
          sx={{
            fontSize: 20,
            fontWeight: 800,
            color: "#2f7e5d",
          }}
        >
          78%
        </Typography>
      </Stack>

      <LinearProgress
        variant="determinate"
        value={78}
        sx={{
          height: 9,
          borderRadius: 10,
          backgroundColor: "#dce9e1",
          "& .MuiLinearProgress-bar": {
            borderRadius: 10,
            background:
              "linear-gradient(90deg, #2f7e5d, #65a985)",
          },
        }}
      />
    </Box>

    {/* Metrics */}
    <Stack spacing={0.8}>
      {/* Pipeline Value */}
      <Box
        sx={{
          px: 1.5,
          py: 1.15,
          borderRadius: 2,
          border: "1px solid #e7eeea",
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
          justifyContent="space-between"
          alignItems="center"
        >
          <Box>
            <Typography
              sx={{
                fontSize: 11,
                fontWeight: 600,
                color: "#7b8d85",
              }}
            >
              Pipeline Value
            </Typography>

            <Typography
              sx={{
                fontSize: 9.5,
                color: "#a0ada7",
                mt: 0.15,
              }}
            >
              Total active pipeline
            </Typography>
          </Box>

          <Typography
            sx={{
              fontSize: 14,
              fontWeight: 800,
              color: "#263a32",
            }}
          >
            ₹38.5L
          </Typography>
        </Stack>
      </Box>

      {/* Conversion Rate */}
      <Box
        sx={{
          px: 1.5,
          py: 1.15,
          borderRadius: 2,
          border: "1px solid #e7eeea",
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
          justifyContent="space-between"
          alignItems="center"
        >
          <Box>
            <Typography
              sx={{
                fontSize: 11,
                fontWeight: 600,
                color: "#7b8d85",
              }}
            >
              Conversion Rate
            </Typography>

            <Typography
              sx={{
                fontSize: 9.5,
                color: "#a0ada7",
                mt: 0.15,
              }}
            >
              Lead to deal conversion
            </Typography>
          </Box>

          <Typography
            sx={{
              fontSize: 14,
              fontWeight: 800,
              color: "#2f7e5d",
            }}
          >
            23.4%
          </Typography>
        </Stack>
      </Box>

      {/* Average Deal */}
      <Box
        sx={{
          px: 1.5,
          py: 1.15,
          borderRadius: 2,
          border: "1px solid #e7eeea",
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
          justifyContent="space-between"
          alignItems="center"
        >
          <Box>
            <Typography
              sx={{
                fontSize: 11,
                fontWeight: 600,
                color: "#7b8d85",
              }}
            >
              Average Deal
            </Typography>

            <Typography
              sx={{
                fontSize: 9.5,
                color: "#a0ada7",
                mt: 0.15,
              }}
            >
              Average value per deal
            </Typography>
          </Box>

          <Typography
            sx={{
              fontSize: 14,
              fontWeight: 800,
              color: "#263a32",
            }}
          >
            ₹68,900
          </Typography>
        </Stack>
      </Box>

      {/* Average Sales Cycle */}
      <Box
        sx={{
          px: 1.5,
          py: 1.15,
          borderRadius: 2,
          border: "1px solid #e7eeea",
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
          justifyContent="space-between"
          alignItems="center"
        >
          <Box>
            <Typography
              sx={{
                fontSize: 11,
                fontWeight: 600,
                color: "#7b8d85",
              }}
            >
              Average Sales Cycle
            </Typography>

            <Typography
              sx={{
                fontSize: 9.5,
                color: "#a0ada7",
                mt: 0.15,
              }}
            >
              Average time to close
            </Typography>
          </Box>

          <Typography
            sx={{
              fontSize: 14,
              fontWeight: 800,
              color: "#263a32",
            }}
          >
            18 Days
          </Typography>
        </Stack>
      </Box>
    </Stack>
  </Stack>
</CardContent>

        </SectionAccordion>
      </Stack>

      <Box sx={{ mt: 2 }}>
        <SectionAccordion title="Sales Tracker" subtitle="Performance by salesperson">
          <CardContent sx={{ p: 0, "&:last-child": { pb: 0 } }}>
          <Box
            sx={{
              mb: 1.5,
              px: 1.5,
              py: 1.1,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderRadius: 2,
              backgroundColor: "#f8faf9",
              border: "1px solid #e9efec",
            }}
          >
            <Typography sx={{ color: "#708078", fontSize: 10.5 }}>
              Live sales performance overview
            </Typography>
            <Chip
              label={`${salesTracker.length} salespeople`}
              size="small"
              sx={{
                height: 26,
                borderRadius: 1.5,
                color: "#2d765c",
                backgroundColor: "#f1f7f4",
                border: "1px solid #dfece5",
                fontSize: 10,
                fontWeight: 700,
              }}
            />
          </Box>

          <TableContainer
            sx={{
              overflowX: "auto",
              border: "1px solid #e9efec",
              borderRadius: 2.5,
              "&::-webkit-scrollbar": { height: 6 },
              "&::-webkit-scrollbar-thumb": {
                backgroundColor: "#dce5e0",
                borderRadius: 10,
              },
            }}
          >
            <Table sx={{ minWidth: 760, tableLayout: "fixed" }}>
              <TableHead>
                <TableRow sx={{ backgroundColor: "#f8faf9" }}>
                  {["Salesperson", "Leads", "Follow Ups", "Opportunities", "Won", "Revenue"].map((header) => (
                    <TableCell
                      key={header}
                      sx={{
                        px: header === "Salesperson" ? 2 : 1.5,
                        py: 1.4,
                        borderBottom: "1px solid #e9efec",
                      }}
                    >
                      <Typography sx={{ color: "#708078", fontSize: 10, fontWeight: 700, letterSpacing: ".055em", textTransform: "uppercase", whiteSpace: "nowrap" }}>
                        {header}
                      </Typography>
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>

              <TableBody>
                {visibleRows.map((row) => (
                  <TableRow
                    key={row.name}
                    hover
                    sx={{
                      transition: "background-color .2s ease",
                      "&:hover": { backgroundColor: "#fbfdfc" },
                      "&:last-child td": { borderBottom: 0 },
                    }}
                  >
                    <TableCell sx={{ px: 2, py: 1.5, borderBottom: "1px solid #f0f3f1" }}>
                      <Stack direction="row" spacing={1.2} alignItems="center">
                        <Avatar
                          sx={{
                            width: 36,
                            height: 36,
                            borderRadius: "10px",
                            fontSize: 11,
                            fontWeight: 800,
                            color: "#2d765c",
                            background: "linear-gradient(135deg, #eaf6f0 0%, #dceee6 100%)",
                            border: "1px solid #d5e8df",
                          }}
                        >
                          {row.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </Avatar>

                        <Box sx={{ minWidth: 0 }}>
                          <Typography sx={{ color: "#293b34", fontSize: 12, fontWeight: 700, whiteSpace: "nowrap" }}>
                            {row.name}
                          </Typography>
                          <Typography sx={{ mt: 0.25, color: "#929f99", fontSize: 10.5 }}>
                            Sales team
                          </Typography>
                        </Box>
                      </Stack>
                    </TableCell>

                    {[row.leads, row.followups, row.opportunities].map((value, index) => (
                      <TableCell key={index} sx={{ px: 1.5, py: 1.5, color: "#596a63", fontSize: 12, borderBottom: "1px solid #f0f3f1" }}>
                        {value}
                      </TableCell>
                    ))}
                    <TableCell sx={{ px: 1.5, py: 1.5, borderBottom: "1px solid #f0f3f1" }}>
                      <Chip
                        label={row.won}
                        size="small"
                        sx={{ height: 24, color: "#23734f", backgroundColor: "#e8f6ed", fontSize: 10, fontWeight: 800 }}
                      />
                    </TableCell>

                    <TableCell sx={{ px: 1.5, py: 1.5, borderBottom: "1px solid #f0f3f1" }}>
                      <Typography sx={{ color: "#293b34", fontSize: 12, fontWeight: 800 }}>
                        {row.revenue}
                      </Typography>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
            {pagination}
            </CardContent>
        </SectionAccordion>
      </Box>
    </Box>
  );
}
