import React, { useMemo, useState } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  Chip,
  Avatar,
  Divider,
  LinearProgress,
  IconButton,
  Button,
  Menu,
  MenuItem,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Stack,
} from "@mui/material";

import PeopleAltOutlinedIcon from "@mui/icons-material/PeopleAltOutlined";
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutlineOutlined'
import PersonOffOutlinedIcon from "@mui/icons-material/PersonOffOutlined";
import EventBusyOutlinedIcon from "@mui/icons-material/EventBusyOutlined";
import PersonAddAltOutlinedIcon from "@mui/icons-material/PersonAddAltOutlined";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import WorkOutlineIcon from "@mui/icons-material/WorkOutlined";
import GroupsOutlinedIcon from "@mui/icons-material/GroupsOutlined";
import AssignmentTurnedInOutlinedIcon from "@mui/icons-material/AssignmentTurnedInOutlined";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import ScheduleOutlinedIcon from "@mui/icons-material/ScheduleOutlined";
import LaptopMacOutlinedIcon from "@mui/icons-material/LaptopMacOutlined";
import BadgeOutlinedIcon from "@mui/icons-material/BadgeOutlined";
import FolderSharedOutlinedIcon from "@mui/icons-material/FolderSharedOutlined";
import CloseIcon from "@mui/icons-material/Close";
import AccessTimeOutlinedIcon from "@mui/icons-material/AccessTimeOutlined";
const COLORS = {
  primary: "#2C5BFD",
  background: "#F7F8FC",
  card: "#FFFFFF",
  border: "#E7EAF0",
  text: "#1F2937",
  secondaryText: "#6B7280",
  green: "#27AE61",
  orange: "#EF9B4E",
  red: "#EB5757",
  purple: "#8B5CF6",
  teal: "#0EA5A8",
};

const employees = [
  {
    id: 1,
    name: "Rahul Sharma",
    department: "Development",
    designation: "Senior Developer",
    status: "Present",
    avatar: "RS",
  },
  {
    id: 2,
    name: "Sneha Joshi",
    department: "QA",
    designation: "QA Tester",
    status: "Late",
    avatar: "SJ",
  },
  {
    id: 3,
    name: "Priya Singh",
    department: "Digital Marketing",
    designation: "Marketing Executive",
    status: "Present",
    avatar: "PS",
  },
  {
    id: 4,
    name: "Amit Patil",
    department: "Sales",
    designation: "Sales Executive",
    status: "Leave",
    avatar: "AP",
  },
  {
    id: 5,
    name: "Neha Verma",
    department: "Development",
    designation: "Frontend Developer",
    status: "Present",
    avatar: "NV",
  },
];

const interviews = [
  {
    id: 1,
    candidate: "Arjun Kumar",
    position: "Java Developer",
    round: "Technical Round",
    interviewer: "Rahul Sharma",
    time: "10:00 AM",
    status: "Scheduled",
  },
  {
    id: 2,
    candidate: "Pooja Mehta",
    position: "Digital Marketing Executive",
    round: "HR Round",
    interviewer: "HR",
    time: "11:30 AM",
    status: "Scheduled",
  },
  {
    id: 3,
    candidate: "Vikas Singh",
    position: "Sales Executive",
    round: "Manager Round",
    interviewer: "Sales Manager",
    time: "02:00 PM",
    status: "Scheduled",
  },
  {
    id: 4,
    candidate: "Rahul Verma",
    position: "Frontend Developer",
    round: "Technical Round",
    interviewer: "Rahul Sharma",
    time: "03:30 PM",
    status: "Scheduled",
  },
];

const recentActivities = [
  {
    id: 1,
    title: "Sneha Patel completed onboarding",
    description: "QA Tester • Onboarding completed",
    time: "20 min ago",
    icon: <CheckCircleOutlineIcon />,
    type: "success",
  },
  {
    id: 2,
    title: "New candidate added",
    description: "Arjun Kumar • Java Developer",
    time: "1 hour ago",
    icon: <PersonAddAltOutlinedIcon />,
    type: "primary",
  },
  {
    id: 3,
    title: "Leave request submitted",
    description: "Amit Patil • Casual Leave",
    time: "2 hours ago",
    icon: <EventBusyOutlinedIcon />,
    type: "warning",
  },
  {
    id: 4,
    title: "Offer letter generated",
    description: "Pooja Mehta • Digital Marketing",
    time: "3 hours ago",
    icon: <DescriptionOutlinedIcon />,
    type: "purple",
  },
  {
    id: 5,
    title: "Employee document uploaded",
    description: "Rahul Sharma • Experience Certificate",
    time: "5 hours ago",
    icon: <FolderSharedOutlinedIcon />,
    type: "teal",
  },
];

const onboardingEmployees = [
  {
    name: "Sneha Patel",
    position: "QA Tester",
    progress: 100,
    status: "Completed",
  },
  {
    name: "Pooja Mehta",
    position: "Digital Marketing Executive",
    progress: 75,
    status: "In Progress",
  },
  {
    name: "Aman Shah",
    position: "Sales Executive",
    progress: 45,
    status: "In Progress",
  },
];

const departmentData = [
  {
    department: "Development",
    employees: 18,
    percentage: 38,
  },
  {
    department: "Sales",
    employees: 12,
    percentage: 25,
  },
  {
    department: "Digital Marketing",
    employees: 10,
    percentage: 21,
  },
  {
    department: "QA",
    employees: 8,
    percentage: 16,
  },
];

const StatCard = ({
  title,
  value,
  subtitle,
  icon,
  iconBackground,
  iconColor,
  trend,
}) => {
  return (
    <Card
      elevation={0}
      sx={{
        height: "100%",
        border: `1px solid ${COLORS.border}`,
        borderRadius: "12px",
        background: COLORS.card,
      }}
    >
      <CardContent sx={{ p: 2.2 }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
          }}
        >
          <Box>
            <Typography
              sx={{
                fontSize: "13px",
                fontWeight: 500,
                color: COLORS.secondaryText,
                mb: 1,
              }}
            >
              {title}
            </Typography>

            <Typography
              sx={{
                fontSize: "27px",
                lineHeight: 1,
                fontWeight: 700,
                color: COLORS.text,
                mb: 1,
              }}
            >
              {value}
            </Typography>

            {subtitle && (
              <Typography
                sx={{
                  fontSize: "11px",
                  color: COLORS.secondaryText,
                }}
              >
                {subtitle}
              </Typography>
            )}
          </Box>

          <Box
            sx={{
              width: 42,
              height: 42,
              borderRadius: "10px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: iconBackground,
              color: iconColor,
            }}
          >
            {icon}
          </Box>
        </Box>

        {trend && (
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 0.5,
              mt: 1.5,
            }}
          >
            <TrendingUpIcon
              sx={{
                fontSize: 15,
                color: COLORS.green,
              }}
            />

            <Typography
              sx={{
                fontSize: "11px",
                color: COLORS.green,
                fontWeight: 600,
              }}
            >
              {trend}
            </Typography>
          </Box>
        )}
      </CardContent>
    </Card>
  );
};

const SectionCard = ({
  title,
  subtitle,
  children,
  action,
  minHeight = "100%",
}) => {
  return (
    <Card
      elevation={0}
      sx={{
        border: `1px solid ${COLORS.border}`,
        borderRadius: "12px",
        background: COLORS.card,
        height: minHeight,
      }}
    >
      <CardContent sx={{ p: 2.2 }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            mb: 2,
          }}
        >
          <Box>
            <Typography
              sx={{
                fontSize: "15px",
                fontWeight: 700,
                color: COLORS.text,
              }}
            >
              {title}
            </Typography>

            {subtitle && (
              <Typography
                sx={{
                  fontSize: "11px",
                  color: COLORS.secondaryText,
                  mt: 0.4,
                }}
              >
                {subtitle}
              </Typography>
            )}
          </Box>

          {action}
        </Box>

        {children}
      </CardContent>
    </Card>
  );
};

const statusStyles = {
  Present: {
    color: COLORS.green,
    background: "#EAF8F0",
  },
  Late: {
    color: COLORS.orange,
    background: "#FFF5E8",
  },
  Leave: {
    color: COLORS.red,
    background: "#FDECEC",
  },
  Scheduled: {
    color: COLORS.primary,
    background: "#EEF2FF",
  },
  Completed: {
    color: COLORS.green,
    background: "#EAF8F0",
  },
  "In Progress": {
    color: COLORS.primary,
    background: "#EEF2FF",
  },
};

const HRDashboard = () => {
  const [menuAnchor, setMenuAnchor] = useState(null);
  const [selectedEmployee, setSelectedEmployee] = useState(null);

  const today = new Date();

  const formattedDate = today.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  const attendancePercentage = useMemo(() => {
    return Math.round((41 / 48) * 100);
  }, []);

  return (
    <Box
      sx={{
        minHeight: "100vh",

        p: {
          xs: 1.5,
          sm: 2,
          md: 2.5,
        },
      }}
    >
      {/* ---------------------------------------------------- */}
      {/* HEADER */}
      {/* ---------------------------------------------------- */}

      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: {
            xs: "flex-start",
            md: "center",
          },
          gap: 2,
          mb: 2.5,
          flexDirection: {
            xs: "column",
            md: "row",
          },
        }}
      >
        <Box>
          <Typography
            sx={{
              fontSize: {
                xs: 22,
                md: 27,
              },
              fontWeight: 700,
              color: '#172033',
            }}
          >
            Good Morning, HR Manager👋
          </Typography>
           <Typography
                      sx={{
                        mt: 0.5,
                        fontSize: 14,
                        color: '#7A8495',
                      }}
                    >
            Manage employees, recruitment, onboarding and HR activities
                    </Typography>
        </Box>

      </Box>

      {/* ---------------------------------------------------- */}
      {/* EMPLOYEE SUMMARY */}
      {/* ---------------------------------------------------- */}

      <Grid container spacing={2} sx={{ mb: 2 }}>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatCard
            title="Total Employees"
            value="48"
            subtitle="Active employees"
            icon={<PeopleAltOutlinedIcon />}
            iconBackground="#EEF2FF"
            iconColor={COLORS.primary}
            trend="+2 this month"
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatCard
            title="Present Today"
            value="41"
            subtitle="85.4% attendance"
            icon={<CheckCircleOutlineIcon />}
            iconBackground="#EAF8F0"
            iconColor={COLORS.green}
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatCard
            title="Absent Today"
            value="4"
            subtitle="Employees absent"
            icon={<PersonOffOutlinedIcon />}
            iconBackground="#FDECEC"
            iconColor={COLORS.red}
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatCard
            title="On Leave"
            value="3"
            subtitle="Approved leave today"
            icon={<EventBusyOutlinedIcon />}
            iconBackground="#FFF5E8"
            iconColor={COLORS.orange}
          />
        </Grid>
      </Grid>

      <Grid container spacing={2} sx={{ mb: 2 }}>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatCard
            title="New Employees"
            value="2"
            subtitle="Joined this month"
            icon={<PersonAddAltOutlinedIcon />}
            iconBackground="#EEF2FF"
            iconColor={COLORS.primary}
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatCard
            title="Candidates"
            value="24"
            subtitle="Active candidates"
            icon={<GroupsOutlinedIcon />}
            iconBackground="#F3EEFF"
            iconColor={COLORS.purple}
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatCard
            title="Interviews Today"
            value="5"
            subtitle="Scheduled interviews"
            icon={<ScheduleOutlinedIcon />}
            iconBackground="#EAF8F0"
            iconColor={COLORS.teal}
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatCard
            title="Pending Documents"
            value="4"
            subtitle="Requires HR action"
            icon={<DescriptionOutlinedIcon />}
            iconBackground="#FFF5E8"
            iconColor={COLORS.orange}
          />
        </Grid>
      </Grid>

      {/* ---------------------------------------------------- */}
      {/* RECRUITMENT + ATTENDANCE */}
      {/* ---------------------------------------------------- */}

      <Grid container spacing={2} sx={{ mb: 2 }}>
        <Grid size={{ xs: 12, lg: 7 }}>
          <SectionCard
            title="Recruitment Overview"
            subtitle="Current hiring pipeline"
            action={
              <IconButton
                size="small"
                onClick={(event) => setMenuAnchor(event.currentTarget)}
              >
                <MoreVertIcon fontSize="small" />
              </IconButton>
            }
          >
            <Grid container spacing={1.5} sx={{ mb: 2 }}>
              {[
                ["Open Positions", "6", WorkOutlineIcon, COLORS.primary],
                ["Applications", "24", DescriptionOutlinedIcon, COLORS.purple],
                ["Shortlisted", "12", GroupsOutlinedIcon, COLORS.teal],
                ["Selected", "3", CheckCircleOutlineIcon, COLORS.green],
              ].map(([title, value, Icon, color]) => (
                <Grid size={{ xs: 6, sm: 3 }} key={title}>
                  <Box
                    sx={{
                      border: `1px solid ${COLORS.border}`,
                      borderRadius: "9px",
                      p: 1.4,
                    }}
                  >
                    <Icon
                      sx={{
                        fontSize: 20,
                        color,
                        mb: 0.7,
                      }}
                    />

                    <Typography
                      sx={{
                        fontSize: "20px",
                        fontWeight: 700,
                        color: COLORS.text,
                      }}
                    >
                      {value}
                    </Typography>

                    <Typography
                      sx={{
                        fontSize: "10px",
                        color: COLORS.secondaryText,
                      }}
                    >
                      {title}
                    </Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>

            <Typography
              sx={{
                fontSize: "12px",
                fontWeight: 700,
                color: COLORS.text,
                mb: 1.5,
              }}
            >
              Recruitment Funnel
            </Typography>

            {[
              ["Applications", 24, 100, COLORS.primary],
              ["Screening", 12, 50, COLORS.purple],
              ["Shortlisted", 8, 33, COLORS.teal],
              ["Interview", 5, 21, COLORS.orange],
              ["Selected", 3, 13, COLORS.green],
            ].map(([label, value, percentage, color]) => (
              <Box key={label} sx={{ mb: 1.3 }}>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    mb: 0.5,
                  }}
                >
                  <Typography
                    sx={{
                      fontSize: "11px",
                      color: COLORS.text,
                    }}
                  >
                    {label}
                  </Typography>

                  <Typography
                    sx={{
                      fontSize: "11px",
                      fontWeight: 600,
                      color: COLORS.secondaryText,
                    }}
                  >
                    {value}
                  </Typography>
                </Box>

                <LinearProgress
                  variant="determinate"
                  value={percentage}
                  sx={{
                    height: 6,
                    borderRadius: 5,
                    backgroundColor: "#EEF0F4",
                    "& .MuiLinearProgress-bar": {
                      borderRadius: 5,
                      backgroundColor: color,
                    },
                  }}
                />
              </Box>
            ))}
          </SectionCard>
        </Grid>

        <Grid size={{ xs: 12, lg: 5 }}>
          <SectionCard
            title="Attendance Overview"
            subtitle="Today's employee attendance"
          >
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                mb: 2,
              }}
            >
              <Box
                sx={{
                  width: 150,
                  height: 150,
                  borderRadius: "50%",
                  background: `conic-gradient(
                    ${COLORS.green} 0% 85.4%,
                    ${COLORS.orange} 85.4% 91.6%,
                    ${COLORS.red} 91.6% 100%
                  )`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Box
                  sx={{
                    width: 112,
                    height: 112,
                    borderRadius: "50%",
                    background: "#fff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexDirection: "column",
                  }}
                >
                  <Typography
                    sx={{
                      fontSize: "25px",
                      fontWeight: 700,
                      color: COLORS.text,
                    }}
                  >
                    {attendancePercentage}%
                  </Typography>

                  <Typography
                    sx={{
                      fontSize: "10px",
                      color: COLORS.secondaryText,
                    }}
                  >
                    Attendance
                  </Typography>
                </Box>
              </Box>
            </Box>

            <Grid container spacing={1}>
              {[
                ["Present", "41", COLORS.green],
                ["Late", "3", COLORS.orange],
                ["Absent", "4", COLORS.red],
                ["Leave", "3", COLORS.purple],
              ].map(([label, value, color]) => (
                <Grid size={6} key={label}>
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                      p: 1,
                    }}
                  >
                    <Box
                      sx={{
                        width: 8,
                        height: 8,
                        borderRadius: "50%",
                        background: color,
                      }}
                    />

                    <Typography
                      sx={{
                        fontSize: "11px",
                        color: COLORS.secondaryText,
                        flex: 1,
                      }}
                    >
                      {label}
                    </Typography>

                    <Typography
                      sx={{
                        fontSize: "12px",
                        fontWeight: 700,
                      }}
                    >
                      {value}
                    </Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </SectionCard>
        </Grid>
      </Grid>

      {/* ---------------------------------------------------- */}
      {/* UPCOMING INTERVIEWS + ONBOARDING */}
      {/* ---------------------------------------------------- */}

      <Grid container spacing={2} sx={{ mb: 2 }}>
        <Grid size={{ xs: 12, lg: 6 }}>
          <SectionCard
            title="Upcoming Interviews"
            subtitle="Today's interview schedule"
            action={
              <Button
                endIcon={<ArrowForwardIosIcon sx={{ fontSize: "11px !important" }} />}
                sx={{
                  textTransform: "none",
                  fontSize: "11px",
                  color: COLORS.primary,
                  minWidth: "auto",
                }}
              >
                View All
              </Button>
            }
          >
            <Box sx={{ overflowX: "auto" }}>
              <Box
                sx={{
                  minWidth: 600,
                }}
              >
                <Box
                  sx={{
                    display: "grid",
                    gridTemplateColumns: "1.5fr 1.3fr 1.2fr 1fr 0.8fr",
                    gap: 1,
                    px: 1,
                    py: 1,
                    background: "#F8F9FB",
                    borderRadius: "7px",
                  }}
                >
                  {[
                    "Candidate",
                    "Position",
                    "Round",
                    "Interviewer",
                    "Time",
                  ].map((header) => (
                    <Typography
                      key={header}
                      sx={{
                        fontSize: "10px",
                        fontWeight: 700,
                        color: COLORS.secondaryText,
                      }}
                    >
                      {header}
                    </Typography>
                  ))}
                </Box>

                {interviews.map((item) => (
                  <Box
                    key={item.id}
                    sx={{
                      display: "grid",
                      gridTemplateColumns: "1.5fr 1.3fr 1.2fr 1fr 0.8fr",
                      gap: 1,
                      alignItems: "center",
                      px: 1,
                      py: 1.3,
                      borderBottom: `1px solid ${COLORS.border}`,
                    }}
                  >
                    <Typography
                      sx={{
                        fontSize: "11px",
                        fontWeight: 600,
                        color: COLORS.text,
                      }}
                    >
                      {item.candidate}
                    </Typography>

                    <Typography
                      sx={{
                        fontSize: "10px",
                        color: COLORS.secondaryText,
                      }}
                    >
                      {item.position}
                    </Typography>

                    <Typography
                      sx={{
                        fontSize: "10px",
                        color: COLORS.secondaryText,
                      }}
                    >
                      {item.round}
                    </Typography>

                    <Typography
                      sx={{
                        fontSize: "10px",
                        color: COLORS.secondaryText,
                      }}
                    >
                      {item.interviewer}
                    </Typography>

                    <Chip
                      label={item.time}
                      size="small"
                      sx={{
                        height: 24,
                        width: "fit-content",
                        fontSize: "10px",
                        background: "#EEF2FF",
                        color: COLORS.primary,
                        fontWeight: 600,
                      }}
                    />
                  </Box>
                ))}
              </Box>
            </Box>
          </SectionCard>
          
        </Grid>
         <Grid size={{ xs: 12, md: 6 }}>
          <SectionCard
            title="Pending HR Actions"
            subtitle="Items requiring HR attention"
          >
            {[
              {
                title: "Interview feedback pending",
                count: "3",
                icon: <ScheduleOutlinedIcon />,
                color: COLORS.orange,
              },
              {
                title: "Employee documents pending",
                count: "4",
                icon: <DescriptionOutlinedIcon />,
                color: COLORS.red,
              },
              {
                title: "Onboarding tasks pending",
                count: "5",
                icon: <AssignmentTurnedInOutlinedIcon />,
                color: COLORS.primary,
              },
              {
                title: "Attendance corrections",
                count: "2",
                icon: <AccessTimeOutlinedIcon />,
                color: COLORS.purple,
              },
              {
                title: "Leave requests",
                count: "3",
                icon: <EventBusyOutlinedIcon />,
                color: COLORS.teal,
              },
            ].map((item) => (
              <Box
                key={item.title}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1.2,
                  p: 1.1,
                  borderBottom: `1px solid ${COLORS.border}`,
                }}
              >
                <Box
                  sx={{
                    width: 32,
                    height: 32,
                    borderRadius: "8px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: `${item.color}15`,
                    color: item.color,
                  }}
                >
                  {React.cloneElement(item.icon, {
                    sx: { fontSize: 18 },
                  })}
                </Box>

                <Typography
                  sx={{
                    flex: 1,
                    fontSize: "11px",
                    color: COLORS.text,
                  }}
                >
                  {item.title}
                </Typography>

                <Chip
                  label={item.count}
                  size="small"
                  sx={{
                    height: 23,
                    minWidth: 28,
                    fontSize: "10px",
                    fontWeight: 700,
                    background: "#F3F4F6",
                    color: COLORS.text,
                  }}
                />

                <ArrowForwardIosIcon
                  sx={{
                    fontSize: 11,
                    color: "#9CA3AF",
                  }}
                />
              </Box>
            ))}
          </SectionCard>
        </Grid>
      </Grid>

      {/* ---------------------------------------------------- */}
      {/* RECENT ACTIVITY */}
      {/* ---------------------------------------------------- */}

      <Grid container spacing={2}>
        <Grid size={{ xs: 12 }}>
          <SectionCard
            title="Recent HR Activity"
            subtitle="Latest employee and recruitment activities"
            action={
              <Button
                endIcon={<ArrowForwardIosIcon sx={{ fontSize: "11px !important" }} />}
                sx={{
                  textTransform: "none",
                  fontSize: "11px",
                  color: COLORS.primary,
                  minWidth: "auto",
                }}
              >
                View Activity
              </Button>
            }
          >
            <List sx={{ p: 0 }}>
              {recentActivities.map((activity, index) => {
                const activityColors = {
                  success: COLORS.green,
                  primary: COLORS.primary,
                  warning: COLORS.orange,
                  purple: COLORS.purple,
                  teal: COLORS.teal,
                };

                const activityColor =
                  activityColors[activity.type] || COLORS.primary;

                return (
                  <React.Fragment key={activity.id}>
                    <ListItem
                      disableGutters
                      sx={{
                        py: 1,
                      }}
                    >
                      <ListItemAvatar sx={{ minWidth: 45 }}>
                        <Avatar
                          sx={{
                            width: 32,
                            height: 32,
                            background: `${activityColor}15`,
                            color: activityColor,
                          }}
                        >
                          {React.cloneElement(activity.icon, {
                            sx: { fontSize: 17 },
                          })}
                        </Avatar>
                      </ListItemAvatar>

                      <ListItemText
                        primary={
                          <Typography
                            sx={{
                              fontSize: "11px",
                              fontWeight: 600,
                              color: COLORS.text,
                            }}
                          >
                            {activity.title}
                          </Typography>
                        }
                        secondary={
                          <Typography
                            sx={{
                              fontSize: "10px",
                              color: COLORS.secondaryText,
                              mt: 0.2,
                            }}
                          >
                            {activity.description}
                          </Typography>
                        }
                      />

                      <Typography
                        sx={{
                          fontSize: "9px",
                          color: COLORS.secondaryText,
                          ml: 2,
                        }}
                      >
                        {activity.time}
                      </Typography>
                    </ListItem>

                    {index !== recentActivities.length - 1 && (
                      <Divider />
                    )}
                  </React.Fragment>
                );
              })}
            </List>
          </SectionCard>
        </Grid>
      </Grid>

      {/* ---------------------------------------------------- */}
      {/* MORE MENU */}
      {/* ---------------------------------------------------- */}

      <Menu
        anchorEl={menuAnchor}
        open={Boolean(menuAnchor)}
        onClose={() => setMenuAnchor(null)}
        PaperProps={{
          sx: {
            borderRadius: "8px",
            minWidth: 160,
            mt: 0.5,
          },
        }}
      >
        <MenuItem
          sx={{
            fontSize: "12px",
          }}
          onClick={() => setMenuAnchor(null)}
        >
          View Recruitment
        </MenuItem>

        <MenuItem
          sx={{
            fontSize: "12px",
          }}
          onClick={() => setMenuAnchor(null)}
        >
          View Candidates
        </MenuItem>

        <MenuItem
          sx={{
            fontSize: "12px",
          }}
          onClick={() => setMenuAnchor(null)}
        >
          Recruitment Reports
        </MenuItem>
      </Menu>

      {/* ---------------------------------------------------- */}
      {/* EMPLOYEE QUICK VIEW */}
      {/* ---------------------------------------------------- */}

      {selectedEmployee && (
        <Box
          sx={{
            position: "fixed",
            inset: 0,
            background: "rgba(15, 23, 42, 0.35)",
            zIndex: 1300,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            p: 2,
          }}
          onClick={() => setSelectedEmployee(null)}
        >
          <Card
            elevation={0}
            onClick={(event) => event.stopPropagation()}
            sx={{
              width: "100%",
              maxWidth: 430,
              borderRadius: "14px",
              background: "#fff",
            }}
          >
            <CardContent sx={{ p: 2.5 }}>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    gap: 1.5,
                    alignItems: "center",
                  }}
                >
                  <Avatar
                    sx={{
                      width: 48,
                      height: 48,
                      background: "#EEF2FF",
                      color: COLORS.primary,
                      fontWeight: 700,
                    }}
                  >
                    {selectedEmployee.avatar}
                  </Avatar>

                  <Box>
                    <Typography
                      sx={{
                        fontSize: "16px",
                        fontWeight: 700,
                        color: COLORS.text,
                      }}
                    >
                      {selectedEmployee.name}
                    </Typography>

                    <Typography
                      sx={{
                        fontSize: "11px",
                        color: COLORS.secondaryText,
                      }}
                    >
                      {selectedEmployee.designation}
                    </Typography>
                  </Box>
                </Box>

                <IconButton
                  size="small"
                  onClick={() => setSelectedEmployee(null)}
                >
                  <CloseIcon fontSize="small" />
                </IconButton>
              </Box>

              <Divider sx={{ my: 2 }} />

              <Stack spacing={1.5}>
                <Box
                  sx={{
                    display: "flex",
                    gap: 1.2,
                    alignItems: "center",
                  }}
                >
                  <BadgeOutlinedIcon
                    sx={{
                      fontSize: 19,
                      color: COLORS.primary,
                    }}
                  />

                  <Box>
                    <Typography
                      sx={{
                        fontSize: "9px",
                        color: COLORS.secondaryText,
                      }}
                    >
                      Department
                    </Typography>

                    <Typography
                      sx={{
                        fontSize: "11px",
                        fontWeight: 600,
                      }}
                    >
                      {selectedEmployee.department}
                    </Typography>
                  </Box>
                </Box>

                <Box
                  sx={{
                    display: "flex",
                    gap: 1.2,
                    alignItems: "center",
                  }}
                >
                  <LaptopMacOutlinedIcon
                    sx={{
                      fontSize: 19,
                      color: COLORS.purple,
                    }}
                  />

                  <Box>
                    <Typography
                      sx={{
                        fontSize: "9px",
                        color: COLORS.secondaryText,
                      }}
                    >
                      Designation
                    </Typography>

                    <Typography
                      sx={{
                        fontSize: "11px",
                        fontWeight: 600,
                      }}
                    >
                      {selectedEmployee.designation}
                    </Typography>
                  </Box>
                </Box>

                <Box
                  sx={{
                    display: "flex",
                    gap: 1.2,
                    alignItems: "center",
                  }}
                >
                  <AccessTimeOutlinedIcon
                    sx={{
                      fontSize: 19,
                      color: COLORS.teal,
                    }}
                  />

                  <Box>
                    <Typography
                      sx={{
                        fontSize: "9px",
                        color: COLORS.secondaryText,
                      }}
                    >
                      Today's Status
                    </Typography>

                    <Chip
                      label={selectedEmployee.status}
                      size="small"
                      sx={{
                        mt: 0.3,
                        height: 23,
                        fontSize: "9px",
                        background:
                          statusStyles[selectedEmployee.status]
                            ?.background || "#EEF2FF",
                        color:
                          statusStyles[selectedEmployee.status]?.color ||
                          COLORS.primary,
                        fontWeight: 600,
                      }}
                    />
                  </Box>
                </Box>
              </Stack>

              <Button
                fullWidth
                variant="contained"
                sx={{
                  mt: 2.5,
                  textTransform: "none",
                  borderRadius: "8px",
                  background: COLORS.primary,
                  boxShadow: "none",
                  fontSize: "12px",
                  "&:hover": {
                    background: "#244DE0",
                    boxShadow: "none",
                  },
                }}
              >
                View Employee Profile
              </Button>
            </CardContent>
          </Card>
        </Box>
      )}
    </Box>
  );
};

export default HRDashboard;