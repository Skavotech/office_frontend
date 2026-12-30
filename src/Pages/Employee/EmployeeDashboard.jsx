
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  Chip,
  Button,
  Avatar,
  LinearProgress,
  Alert,
  CircularProgress,
} from "@mui/material";

import {
  AccessTimeOutlined as AccessTimeOutlinedIcon,
  CalendarMonthOutlined as CalendarMonthOutlinedIcon,
  ArrowForwardIosOutlined as ArrowForwardIosOutlinedIcon,
  EventAvailableOutlined as EventAvailableOutlinedIcon,
} from "@mui/icons-material";
import { getMyAttendance } from "../../redux/slices/attendanceSlice";
import { getMyLeave } from "../../redux/slices/leaveSlice";
import { refreshEmployeeProfile } from "../../redux/slices/authSlice";

/* =========================================================
   COLORS
========================================================= */

const COLORS = {
  primary: "#61A9B5",
  primaryDark: "#4E919D",
  primaryLight: "#EAF5F7",
  background: "#F6F8F9",
  white: "#FFFFFF",
  border: "#E4E9EC",
  text: "#1F2937",
  secondaryText: "#6B7280",
  mutedText: "#9CA3AF",
  success: "#27AE61",
  warning: "#EF9B4E",
  danger: "#EB5757",
  blue: "#4F67D8",

  successLight: "#EAF7EF",
  warningLight: "#FFF4E8",
  dangerLight: "#FDECEC",
  blueLight: "#EEF2FF",
};

const getLocalDateString = (date = new Date()) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const formatTime = (time) => {
  if (!time) return "--";

  const [hours, minutes] = time.split(":").map(Number);
  if (Number.isNaN(hours) || Number.isNaN(minutes)) return time;

  const suffix = hours >= 12 ? "PM" : "AM";
  return `${String(hours % 12 || 12).padStart(2, "0")}:${String(minutes).padStart(2, "0")} ${suffix}`;
};

const getInitials = (name) =>
  String(name || "")
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase() || "EM";

const getActivityTimestamp = (dateValue) => {
  if (!dateValue) return 0;
  const date = /^\d{2}\/\d{2}\/\d{4}$/.test(dateValue)
    ? new Date(`${dateValue.slice(6)}-${dateValue.slice(3, 5)}-${dateValue.slice(0, 2)}`)
    : new Date(dateValue);
  return Number.isNaN(date.getTime()) ? 0 : date.getTime();
};

const getAttendanceStyle = (status) => {
  switch (status) {
    case "Present":
      return { color: COLORS.success, backgroundColor: COLORS.successLight };
    case "Late":
      return { color: COLORS.warning, backgroundColor: COLORS.warningLight };
    case "WFH":
      return { color: COLORS.blue, backgroundColor: COLORS.blueLight };
    case "Leave":
      return { color: COLORS.primaryDark, backgroundColor: COLORS.primaryLight };
    case "Absent":
      return { color: COLORS.danger, backgroundColor: COLORS.dangerLight };
    default:
      return { color: COLORS.secondaryText, backgroundColor: "#F1F3F5" };
  }
};

/* =========================================================
   SECTION CARD
========================================================= */

const SectionCard = ({
  title,
  subtitle,
  action,
  children,
  sx = {},
}) => {
  return (
    <Card
      sx={{
        height: "100%",
        border: `1px solid ${COLORS.border}`,
        borderRadius: "16px",
        boxShadow: "0 3px 14px rgba(31,41,55,0.035)",
        backgroundColor: COLORS.white,
        overflow: "hidden",
        ...sx,
      }}
    >
      <CardContent
        sx={{
          p: { xs: 1.8, md: 2.2 },
          "&:last-child": {
            pb: { xs: 1.8, md: 2.2 },
          },
        }}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            gap: 2,
            mb: 2,
          }}
        >
          <Box>
            <Typography
              sx={{
                fontSize: 15,
                fontWeight: 800,
                color: COLORS.text,
                letterSpacing: "-0.2px",
              }}
            >
              {title}
            </Typography>

            {subtitle && (
              <Typography
                sx={{
                  fontSize: 11,
                  color: COLORS.secondaryText,
                  mt: 0.45,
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

/* =========================================================
   EMPLOYEE DASHBOARD
========================================================= */

const EmployeeDashboard = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const employee = useSelector((state) => state.auth.user);
  const authError = useSelector((state) => state.auth.error);
  const attendanceRecords = useSelector(
    (state) => state.attendance.records
  );
  const attendanceLoading = useSelector(
    (state) => state.attendance.loading
  );
  const attendanceError = useSelector(
    (state) => state.attendance.error
  );
  const leaveBalances = useSelector((state) => state.leave.balances);
  const leaveRequests = useSelector((state) => state.leave.requests);
  const leaveLoading = useSelector((state) => state.leave.loading);
  const leaveError = useSelector((state) => state.leave.error);

  useEffect(() => {
    if (!employee?.id) return;

    const refreshDashboardData = () => {
      const now = new Date();
      if (employee.role === "employee") {
        dispatch(refreshEmployeeProfile());
      }
      dispatch(
        getMyAttendance(
          `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`
        )
      );
      dispatch(getMyLeave({ year: now.getFullYear() }));
    };

    refreshDashboardData();
    const refreshInterval = window.setInterval(refreshDashboardData, 60_000);
    window.addEventListener("focus", refreshDashboardData);
    return () => {
      window.clearInterval(refreshInterval);
      window.removeEventListener("focus", refreshDashboardData);
    };
  }, [dispatch, employee?.id, employee?.role]);

  const today = new Date();
  const todayString = getLocalDateString(today);
  const todayAttendance = attendanceRecords.find(
    (record) => record.date === todayString
  );
  const attendanceStatus = todayAttendance
    ? todayAttendance.checkOut
      ? "Checked out"
      : todayAttendance.status || "Present"
    : "Not checked in";
  const attendanceStyle = getAttendanceStyle(todayAttendance?.status);
  const isAbsentToday = todayAttendance?.status === "Absent";
  const firstName = employee?.name?.trim().split(/\s+/)[0] || "there";
  const teamLead = employee?.teamLead;
  const teamLeadName =
    typeof teamLead === "string"
      ? teamLead
      : teamLead?.name || teamLead?.employeeName || "";
  const teamLeadDesignation =
    typeof teamLead === "object"
      ? teamLead?.designation || ""
      : employee?.teamLeadDesignation || "";
  const greeting =
    today.getHours() < 12
      ? "Good Morning"
      : today.getHours() < 18
        ? "Good Afternoon"
        : "Good Evening";

  const leaveData = leaveBalances
    .filter(
      (balance) =>
        !String(balance.leaveType || "")
          .toLowerCase()
          .includes("unpaid")
    )
    .map((balance) => ({
      label: balance.leaveType,
      short: getInitials(balance.leaveType),
      remaining: Number(balance.remaining) || 0,
      total: Number(balance.allocated) || 0,
    }));

  const activities = [
    ...attendanceRecords.slice(0, 5).map((record) => ({
      key: `attendance-${record.id || record.date}`,
      title:
        record.status === "Absent"
          ? "Marked absent"
          : record.status === "Leave"
            ? "On leave"
            : record.checkOut
              ? "Attendance completed"
              : "Checked in",
      description: [
        record.checkIn && `Check-in ${formatTime(record.checkIn)}`,
        record.checkOut && `Check-out ${formatTime(record.checkOut)}`,
      ]
        .filter(Boolean)
        .join(" · ") || `Attendance status: ${record.status}`,
      time: record.date,
      type: "attendance",
      timestamp: getActivityTimestamp(record.date),
    })),
    ...leaveRequests.slice(0, 5).map((request) => ({
      key: `leave-${request.id}`,
      title: `Leave ${String(request.status || "requested").toLowerCase()}`,
      description: `${request.leaveType} · ${request.fromDate}${request.fromDate === request.toDate ? "" : ` - ${request.toDate}`}`,
      time: request.appliedOn ? `Applied ${request.appliedOn}` : "",
      type: "leave",
      timestamp: getActivityTimestamp(request.appliedOn),
    })),
  ]
    .sort((a, b) => b.timestamp - a.timestamp)
    .slice(0, 4);

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: COLORS.background,
        p: { xs: 1.5, sm: 2, md: 2.5 },
      }}
    >
      {authError && (
        <Alert severity="error" sx={{ mb: 1.5 }}>
          {authError}
        </Alert>
      )}
      {/* =====================================================
          WELCOME HEADER
      ===================================================== */}
      <Card
        sx={{
          mb: 2.5,
          border: "none",
          borderRadius: "18px",
          overflow: "hidden",
          background:
            "linear-gradient(135deg, #2f7e5d 0%, #a6c8bb 58%, #378364 100%)",
          boxShadow: "0 8px 28px rgba(78,145,157,0.18)",
        }}
      >
        <CardContent
          sx={{
            p: { xs: 2.2, md: 2.8 },
            "&:last-child": {
              pb: { xs: 2.2, md: 2.8 },
            },
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 2,
              flexWrap: "wrap",
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1.7,
              }}
            >
              <Avatar
                sx={{
                  width: 58,
                  height: 58,
                  backgroundColor: "rgba(255,255,255,0.22)",
                  color: COLORS.white,
                  fontWeight: 800,
                  fontSize: 17,
                  border: "2px solid rgba(255,255,255,0.45)",
                }}
              >
                {getInitials(employee?.name)}
              </Avatar>

              <Box>
                <Typography
                  sx={{
                    fontSize: { xs: 20, md: 24 },
                    fontWeight: 800,
                    color: COLORS.white,
                    letterSpacing: "-0.5px",
                  }}
                >
                  {greeting}, {firstName} 👋
                </Typography>

                <Typography
                  sx={{
                    fontSize: 12,
                    color: "rgba(255,255,255,0.82)",
                    mt: 0.45,
                  }}
                >
                  Here's your work overview for {today.toLocaleDateString(undefined, {
                    weekday: "long",
                    day: "numeric",
                    month: "long",
                  })}.
                </Typography>
              </Box>
            </Box>

            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
              }}
            >
              <Chip
                icon={
                  <EventAvailableOutlinedIcon
                    sx={{ fontSize: 16 }}
                  />
                }
                label={attendanceStatus}
                sx={{
                  color: isAbsentToday ? attendanceStyle.color : COLORS.white,
                  backgroundColor: isAbsentToday
                    ? attendanceStyle.backgroundColor
                    : "rgba(255,255,255,0.16)",
                  border: isAbsentToday
                    ? `1px solid ${attendanceStyle.color}`
                    : "1px solid rgba(255,255,255,0.25)",
                  fontWeight: 700,
                  "& .MuiChip-icon": {
                    color: isAbsentToday ? attendanceStyle.color : COLORS.white,
                  },
                }}
              />
            </Box>
          </Box>
        </CardContent>
      </Card>

      {/* =====================================================
          EMPLOYEE PROFILE
      ===================================================== */}

      <Card
        sx={{
          mb: 2.5,
          border: `1px solid ${COLORS.border}`,
          borderRadius: "16px",
          boxShadow: "0 2px 12px rgba(31,41,55,0.025)",
        }}
      >
        <CardContent
          sx={{
            p: 2,
            "&:last-child": {
              pb: 2,
            },
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 2,
              flexWrap: "wrap",
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1.5,
              }}
            >
              <Avatar
                sx={{
                  width: 48,
                  height: 48,
                  backgroundColor: "#e9f5ef",
                  color: "#2f7e5d",
                  fontSize: 14,
                  fontWeight: 800,
                }}
              >
                {getInitials(employee?.name)}
              </Avatar>

              <Box>
                <Typography
                  sx={{
                    fontSize: 15,
                    fontWeight: 800,
                    color: COLORS.text,
                  }}
                >
                  {employee?.name || "Employee"}
                </Typography>

                <Typography
                  sx={{
                    fontSize: 11,
                    color: COLORS.secondaryText,
                    mt: 0.35,
                  }}
                >
                  {[employee?.designation, employee?.department]
                    .filter(Boolean)
                    .join(" • ") || "Employee"}
                </Typography>
              </Box>
            </Box>

            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: { xs: 1.5, sm: 3 },
                flexWrap: "wrap",
              }}
            >
              <Box sx={{ textAlign: { xs: "left", sm: "right" } }}>
                <Typography
                  sx={{
                    fontSize: 10,
                    fontWeight: 700,
                    color: COLORS.secondaryText,
                  }}
                >
                  Team Lead
                </Typography>
                <Typography
                  sx={{
                    fontSize: 12,
                    fontWeight: 750,
                    color: COLORS.text,
                    mt: 0.35,
                  }}
                >
                  {teamLeadName || "Not assigned"}
                </Typography>
                {teamLeadName && teamLeadDesignation && (
                  <Typography
                    sx={{
                      fontSize: 10,
                      color: COLORS.secondaryText,
                      mt: 0.2,
                    }}
                  >
                    {teamLeadDesignation}
                  </Typography>
                )}
              </Box>

              <Chip
                label={employee?.employeeId || "Employee ID unavailable"}
                size="small"
                sx={{
                  height: 25,
                  fontSize: 10,
                  fontWeight: 800,
                  color: "#2f7e5d",
                  backgroundColor: "#e9f5ef",
                }}
              />
            </Box>
          </Box>
        </CardContent>
      </Card>
      {/* =====================================================
          ATTENDANCE + LEAVE
      ===================================================== */}

      <Grid container spacing={2} sx={{ mb: 2.5 }}>
        <Grid item xs={12} md={7}>
          <SectionCard
            title="Leave Balance"
            subtitle={`Available leave for ${today.getFullYear()}`}
            action={
              <Button
                size="small"
                onClick={() => navigate("/my-leave")}
                endIcon={
                  <ArrowForwardIosOutlinedIcon
                    sx={{ fontSize: "12px !important" }}
                  />
                }
                sx={{
                  fontSize: 10.5,
                  fontWeight: 700,
                  color: COLORS.primaryDark,
                }}
              >
                View All
              </Button>
            }
          >
            {leaveError && (
              <Alert severity="error" sx={{ mb: 1.5 }}>
                {leaveError}
              </Alert>
            )}
            {leaveLoading ? (
              <Box sx={{ display: "flex", justifyContent: "center", py: 3 }}>
                <CircularProgress size={24} />
              </Box>
            ) : leaveData.length ? (
            <Grid container spacing={1.5}>
              {leaveData.map((leave) => {
                const percentage =
                  leave.total > 0
                    ? Math.min(100, Math.max(0, (leave.remaining / leave.total) * 100))
                    : 0;

                return (
                  <Grid
                    item
                    xs={12}
                    sm={4}
                    key={leave.short}
                  >
                    <Box
                      sx={{
                        p: 1.5,
                        border: `1px solid ${COLORS.border}`,
                        borderRadius: "12px",
                        transition: "all 0.2s ease",
                        "&:hover": {
                          borderColor: "#C9DDE1",
                          backgroundColor: "#FBFDFD",
                        },
                      }}
                    >
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          mb: 1.2,
                        }}
                      >
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 1,
                          }}
                        >
                          <Box
                            sx={{
                              width: 30,
                              height: 30,
                              borderRadius: "9px",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              backgroundColor:
                                COLORS.primaryLight,
                              color: COLORS.primaryDark,
                              fontSize: 10,
                              fontWeight: 800,
                            }}
                          >
                            {leave.short}
                          </Box>

                          <Typography
                            sx={{
                              fontSize: 11,
                              fontWeight: 750,
                              color: COLORS.text,
                            }}
                          >
                            {leave.label}
                          </Typography>
                        </Box>
                      </Box>

                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "baseline",
                          gap: 0.5,
                        }}
                      >
                        <Typography
                          sx={{
                            fontSize: 22,
                            fontWeight: 850,
                            color: COLORS.text,
                          }}
                        >
                          {leave.remaining}
                        </Typography>

                        <Typography
                          sx={{
                            fontSize: 10,
                            color: COLORS.mutedText,
                          }}
                        >
                          / {leave.total} days
                        </Typography>
                      </Box>

                      <LinearProgress
                        variant="determinate"
                        value={percentage}
                        sx={{
                          mt: 1,
                          height: 5,
                          borderRadius: 5,
                          backgroundColor: "#EEF2F3",
                          "& .MuiLinearProgress-bar": {
                            backgroundColor: COLORS.primary,
                            borderRadius: 5,
                          },
                        }}
                      />
                    </Box>
                  </Grid>
                );
              })}
            </Grid>
            ) : (
              <Typography sx={{ color: COLORS.secondaryText, fontSize: 12, py: 2 }}>
                No leave balances are available.
              </Typography>
            )}
          </SectionCard>
        </Grid>
      </Grid>
    </Box>
  );
};

export default EmployeeDashboard;
