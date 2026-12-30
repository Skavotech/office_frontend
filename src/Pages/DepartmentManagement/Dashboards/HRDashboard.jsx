import { useMemo, useState } from "react";

import {
  Box,
  Card,
  CardContent,
  Typography,
  IconButton,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Stack,
  Grid,
  Accordion,
  AccordionDetails,
  AccordionSummary,
} from "@mui/material";

import PeopleIcon from "@mui/icons-material/People";
import PendingActionsIcon from "@mui/icons-material/PendingActions";
import EventAvailableIcon from "@mui/icons-material/EventAvailable";
import EventBusyIcon from "@mui/icons-material/EventBusy";
import PersonSearchIcon from "@mui/icons-material/PersonSearch";
import HowToRegIcon from "@mui/icons-material/HowToReg";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import RequestQuoteOutlinedIcon from "@mui/icons-material/RequestQuoteOutlined";
import FactCheckOutlinedIcon from "@mui/icons-material/FactCheckOutlined";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import LocalOfferOutlinedIcon from "@mui/icons-material/LocalOfferOutlined";
import ExitToAppOutlinedIcon from "@mui/icons-material/ExitToAppOutlined";
import EventNoteOutlinedIcon from "@mui/icons-material/EventNoteOutlined";
import ExpandMoreRoundedIcon from "@mui/icons-material/ExpandMoreRounded";

import CheckCircleOutlinedIcon from "@mui/icons-material/CheckCircleOutlined";


import {
  hrRecruitment,
  cardSx,
  MetricCard,
  SectionHeader,
  StatusChip,
  EmployeeAvatars,
  MetricRow,
  MiniStat,
  InfoListCard,
  ProgressRow,
  ReleaseCheck,
} from "./dashboardShared";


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


function ActivityGrid({ items }) {
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "1fr",
          sm: "repeat(2, 1fr)",
          md: "repeat(3, 1fr)",
        },
        gap: 1.2,
      }}
    >
      {items.map((item) => (
        <Box
          key={item.label}
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 1.5,
            p: 1.4,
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
          <Stack
            direction="row"
            alignItems="center"
            spacing={1.2}
            sx={{ minWidth: 0 }}
          >
            <Box
              sx={{
                width: 36,
                height: 36,
                borderRadius: 2,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
                backgroundColor: item.iconBg,
                color: item.iconColor,
                "& svg": {
                  fontSize: 19,
                },
              }}
            >
              {item.icon}
            </Box>

            <Typography
              sx={{
                color: "#53655e",
                fontSize: 11,
                fontWeight: 700,
                lineHeight: 1.3,
              }}
            >
              {item.label}
            </Typography>
          </Stack>

          <Box
            sx={{
              minWidth: 34,
              height: 30,
              px: 1,
              borderRadius: 1.8,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: item.iconBg,
              color: item.iconColor,
              fontSize: 14,
              fontWeight: 800,
              flexShrink: 0,
            }}
          >
            {item.value}
          </Box>
        </Box>
      ))}
    </Box>
  );
}


export default function HRDashboard() {
  return (
    <Box>
      {/* ================= SUMMARY CARDS ================= */}
      <Grid container spacing={2}>
        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="Total Employees"
            value="42"
            subtitle="Active employees"
            icon={<PeopleIcon />}
            iconBg="#eff6ff"
            iconColor="#2563eb"
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="Present Today"
            value="37"
            subtitle="88% attendance"
            icon={<EventAvailableIcon />}
            iconBg="#ecfdf5"
            iconColor="#059669"
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="On Leave"
            value="3"
            subtitle="Today"
            icon={<EventBusyIcon />}
            iconBg="#fff7ed"
            iconColor="#ea580c"
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="Late Today"
            value="2"
            subtitle="Requires monitoring"
            icon={<AccessTimeIcon />}
            iconBg="#fef2f2"
            iconColor="#dc2626"
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="Open Positions"
            value="5"
            subtitle="Active recruitment"
            icon={<PersonSearchIcon />}
            iconBg="#f5f3ff"
            iconColor="#7c3aed"
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="New Joinings"
            value="4"
            subtitle="This month"
            icon={<HowToRegIcon />}
            iconBg="#ecfdf5"
            iconColor="#059669"
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="Pending Approvals"
            value="8"
            subtitle="HR actions pending"
            icon={<PendingActionsIcon />}
            iconBg="#fff7ed"
            iconColor="#ea580c"
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="Upcoming Interviews"
            value="7"
            subtitle="Next 7 days"
            icon={<CalendarMonthIcon />}
            iconBg="#eff6ff"
            iconColor="#2563eb"
          />
        </Grid>
      </Grid>


      {/* ================= ACCORDION SECTIONS ================= */}
      <Stack spacing={2} sx={{ mt: 2 }}>

        {/* ================= TODAY'S ATTENDANCE ================= */}
        <SectionAccordion
          title="Today's Attendance"
          subtitle="Employee attendance overview"
        >
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "repeat(2, 1fr)",
                sm: "repeat(3, 1fr)",
                md: "repeat(6, 1fr)",
              },
              gap: 1.2,
            }}
          >
            {[
              {
                label: "Present",
                value: "37",
                icon: <EventAvailableIcon />,
                iconBg: "#edf7f2",
                iconColor: "#2f7e5d",
              },
              {
                label: "Absent",
                value: "2",
                icon: <EventBusyIcon />,
                iconBg: "#fef2f2",
                iconColor: "#dc2626",
              },
              {
                label: "Late",
                value: "2",
                icon: <AccessTimeIcon />,
                iconBg: "#fff7ed",
                iconColor: "#ea580c",
              },
              {
                label: "Leave",
                value: "3",
                icon: <EventNoteOutlinedIcon />,
                iconBg: "#f5f3ff",
                iconColor: "#7c3aed",
              },
              {
                label: "WFH",
                value: "5",
                icon: <PeopleIcon />,
                iconBg: "#eff6ff",
                iconColor: "#2563eb",
              },
              {
                label: "Half Day",
                value: "1",
                icon: <AccessTimeIcon />,
                iconBg: "#fdf4ff",
                iconColor: "#a21caf",
              },
            ].map((item) => (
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
                    transform: "translateY(-2px)",
                    boxShadow: "0 6px 16px rgba(27, 52, 39, .06)",
                  },
                }}
              >
                <Stack
                  direction="row"
                  alignItems="center"
                  justifyContent="space-between"
                  spacing={1}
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
                      color: item.iconColor,
                      fontSize: 20,
                      fontWeight: 800,
                    }}
                  >
                    {item.value}
                  </Typography>
                </Stack>

                <Typography
                  sx={{
                    mt: 1,
                    color: "#53655e",
                    fontSize: 10.5,
                    fontWeight: 700,
                  }}
                >
                  {item.label}
                </Typography>
              </Box>
            ))}
          </Box>
        </SectionAccordion>


        {/* ================= RECRUITMENT PIPELINE ================= */}
        <SectionAccordion
          title="Recruitment Pipeline"
          subtitle="Current open positions and candidate progress"
        >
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
                    "Position",
                    "Applications",
                    "Shortlisted",
                    "Interviews",
                    "Selected",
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
                {hrRecruitment.map((row) => (
                  <TableRow
                    key={row.role}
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
                    <TableCell sx={{ px: 1.8, py: 1.5 }}>
                      <Typography
                        sx={{
                          color: "#293a35",
                          fontSize: 12.5,
                          fontWeight: 700,
                        }}
                      >
                        {row.role}
                      </Typography>
                    </TableCell>

                    <TableCell sx={{ px: 1.8 }}>
                      <Box
                        sx={{
                          display: "inline-flex",
                          minWidth: 38,
                          height: 28,
                          px: 1,
                          alignItems: "center",
                          justifyContent: "center",
                          borderRadius: 1.8,
                          backgroundColor: "#eff6ff",
                          color: "#2563eb",
                          fontSize: 11,
                          fontWeight: 800,
                        }}
                      >
                        {row.applications}
                      </Box>
                    </TableCell>

                    <TableCell sx={{ px: 1.8 }}>
                      <Typography
                        sx={{
                          color: "#53655e",
                          fontSize: 11.5,
                          fontWeight: 700,
                        }}
                      >
                        {row.shortlisted}
                      </Typography>
                    </TableCell>

                    <TableCell sx={{ px: 1.8 }}>
                      <Typography
                        sx={{
                          color: "#53655e",
                          fontSize: 11.5,
                          fontWeight: 700,
                        }}
                      >
                        {row.interviews}
                      </Typography>
                    </TableCell>

                    <TableCell sx={{ px: 1.8 }}>
                      <Box
                        sx={{
                          display: "inline-flex",
                          minWidth: 38,
                          height: 28,
                          px: 1,
                          alignItems: "center",
                          justifyContent: "center",
                          borderRadius: 1.8,
                          backgroundColor: "#edf7f2",
                          color: "#2f7e5d",
                          fontSize: 11,
                          fontWeight: 800,
                        }}
                      >
                        {row.selected}
                      </Box>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </SectionAccordion>


        {/* ================= HR ACTIVITIES ================= */}
        <SectionAccordion
          title="HR Activities"
          subtitle="Pending HR actions and employee documentation"
        >
          <ActivityGrid
            items={[
              {
                label: "Pending Leave Requests",
                value: "5",
                icon: <EventNoteOutlinedIcon />,
                iconBg: "#fff7ed",
                iconColor: "#ea580c",
              },
              {
                label: "Attendance Corrections",
                value: "2",
                icon: <FactCheckOutlinedIcon />,
                iconBg: "#eff6ff",
                iconColor: "#2563eb",
              },
              {
                label: "Onboarding Pending",
                value: "3",
                icon: <HowToRegIcon />,
                iconBg: "#edf7f2",
                iconColor: "#2f7e5d",
              },
              {
                label: "Documents Pending",
                value: "4",
                icon: <DescriptionOutlinedIcon />,
                iconBg: "#f5f3ff",
                iconColor: "#7c3aed",
              },
              {
                label: "Offer Letters",
                value: "2",
                icon: <RequestQuoteOutlinedIcon />,
                iconBg: "#ecfdf5",
                iconColor: "#059669",
              },
              {
                label: "Joining Letters",
                value: "1",
                icon: <LocalOfferOutlinedIcon />,
                iconBg: "#fdf4ff",
                iconColor: "#a21caf",
              },
            ]}
          />
        </SectionAccordion>


        {/* ================= EMPLOYEE STATUS ================= */}
        <SectionAccordion
          title="Employee Status"
          subtitle="Current workforce and employment status"
        >
          <ActivityGrid
            items={[
              {
                label: "Active Employees",
                value: "42",
                icon: <PeopleIcon />,
                iconBg: "#edf7f2",
                iconColor: "#2f7e5d",
              },
              {
                label: "Probation Employees",
                value: "6",
                icon: <AccessTimeIcon />,
                iconBg: "#fff7ed",
                iconColor: "#ea580c",
              },
              {
                label: "New Joiners",
                value: "4",
                icon: <HowToRegIcon />,
                iconBg: "#eff6ff",
                iconColor: "#2563eb",
              },
              {
                label: "Resigned",
                value: "2",
                icon: <ExitToAppOutlinedIcon />,
                iconBg: "#fef2f2",
                iconColor: "#dc2626",
              },
              {
                label: "Notice Period",
                value: "3",
                icon: <EventNoteOutlinedIcon />,
                iconBg: "#f5f3ff",
                iconColor: "#7c3aed",
              },
              {
                label: "Upcoming Confirmations",
                value: "5",
                icon: <CheckCircleOutlinedIcon />,
                iconBg: "#ecfdf5",
                iconColor: "#059669",
              },
            ]}
          />
        </SectionAccordion>

      </Stack>
    </Box>
  );
}

