import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  Box,
  Paper,
  Grid,
  Typography,
  Button,
  Chip,
  TextField,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Divider,
  IconButton,
  InputAdornment,
  Card,
  Stack,
  Alert,
  CircularProgress,
} from "@mui/material";

import {
  EventAvailableOutlined as EventAvailableOutlinedIcon,
  BeachAccessOutlined as BeachAccessOutlinedIcon,
  PendingActionsOutlined as PendingActionsOutlinedIcon,
  EventBusyOutlined as EventBusyOutlinedIcon,
  AddOutlined as AddOutlinedIcon,
  SearchOutlined as SearchOutlinedIcon,
  CloseOutlined as CloseOutlinedIcon,
  CalendarMonthOutlined as CalendarMonthOutlinedIcon,
  CheckCircleOutlineOutlined as CheckCircleOutlineOutlinedIcon,
  CancelOutlined as CancelOutlinedIcon,
  AccessTimeOutlined as AccessTimeOutlinedIcon,
  GroupsOutlined as GroupsOutlinedIcon,
  EventAvailableRounded as EventAvailableRoundedIcon,
} from "@mui/icons-material";

import {  getMyLeave,
  applyLeave,
  cancelLeave,
  clearLeaveMessages,} from "../../redux/slices/leaveSlice";

/* =========================
   THEME
========================= */

const PRIMARY_COLOR = "#1976D2";
const BORDER_COLOR = "#E5E7EB";
const TEXT_PRIMARY = "#1F2937";
const TEXT_SECONDARY = "#6B7280";

/* =========================
   SUMMARY CARD
========================= */

const SummaryCard = ({
  title,
  value,
  subtitle,
  icon,
  iconColor,
}) => {
  return (
    <Grid item xs={12} sm={6} md={3}>
      <Paper
        elevation={0}
        sx={{
          height: "100%",
          border: `1px solid ${BORDER_COLOR}`,
          borderRadius: "12px",
          p: 2,
          backgroundColor: "#fff",
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 2,
          }}
        >
          <Box>
            <Typography
              sx={{
                fontSize: "13px",
                color: TEXT_SECONDARY,
                fontWeight: 500,
                mb: 0.5,
              }}
            >
              {title}
            </Typography>

            <Typography
              sx={{
                fontSize: "25px",
                fontWeight: 700,
                color: TEXT_PRIMARY,
                lineHeight: 1.2,
              }}
            >
              {value}
            </Typography>

            {subtitle && (
              <Typography
                sx={{
                  fontSize: "12px",
                  color: TEXT_SECONDARY,
                  mt: 0.5,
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
              backgroundColor: `${iconColor}12`,
              color: iconColor,
              flexShrink: 0,
            }}
          >
            {icon}
          </Box>
        </Box>
      </Paper>
    </Grid>
  );
};

/* =========================
   STATUS CHIP
========================= */

const StatusChip = ({ status }) => {
  const statusConfig = {
    Approved: {
      color: "#27AE61",
      background: "#EAF8F0",
      icon: (
        <CheckCircleOutlineOutlinedIcon
          sx={{ fontSize: 15 }}
        />
      ),
    },

    Pending: {
      color: "#EF9B4E",
      background: "#FFF5E9",
      icon: (
        <AccessTimeOutlinedIcon sx={{ fontSize: 15 }} />
      ),
    },

    Rejected: {
      color: "#EB5757",
      background: "#FDECEC",
      icon: (
        <CancelOutlinedIcon sx={{ fontSize: 15 }} />
      ),
    },

    Cancelled: {
      color: "#7B8794",
      background: "#F1F3F5",
      icon: (
        <EventBusyOutlinedIcon sx={{ fontSize: 15 }} />
      ),
    },
  };

  const config =
    statusConfig[status] || statusConfig.Pending;

  return (
    <Chip
      icon={config.icon}
      label={status}
      size="small"
      sx={{
        height: 28,
        borderRadius: "7px",
        color: config.color,
        backgroundColor: config.background,
        fontWeight: 600,
        fontSize: "12px",

        "& .MuiChip-icon": {
          color: config.color,
        },
      }}
    />
  );
};

/* =========================
   DATE FORMATTER
========================= */

const formatDate = (dateValue) => {
  if (!dateValue) {
    return "";
  }

  const date = new Date(`${dateValue}T00:00:00`);

  if (Number.isNaN(date.getTime())) {
    return dateValue;
  }

  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

/* =========================
   DATETIME FORMATTER
========================= */

const formatDateTime = (dateValue) => {
  if (!dateValue) {
    return "";
  }

  const date = new Date(dateValue);

  if (Number.isNaN(date.getTime())) {
    return dateValue;
  }

  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

/* =========================
   MY LEAVE
========================= */

const MyLeave = () => {
  const dispatch = useDispatch();

  /* =========================
     REDUX
  ========================= */

  const {
    requests = [],
    summary = {
      total: 0,
      used: 0,
      remaining: 0,
      pending: 0,
    },
    balances = [],
    leaveTypes = [],
    loading = false,
    actionLoading = false,
    error = null,
    successMessage = "",
  } = useSelector((state) => state.leave || {});

  /* =========================
     LOCAL STATE
  ========================= */

  const [openDialog, setOpenDialog] =
    useState(false);

  const [search, setSearch] = useState("");

  const [statusFilter, setStatusFilter] =
    useState("All");

  const [formData, setFormData] = useState({
    leaveType: "",
    fromDate: "",
    toDate: "",
    duration: "",
    reason: "",
  });

  /* =========================
     LOAD LEAVE DATA
  ========================= */

  useEffect(() => {
    dispatch(getMyLeave());
  }, [dispatch]);

  /* =========================
     CLEAR SUCCESS / ERROR
  ========================= */

  useEffect(() => {
    if (!successMessage && !error) {
      return undefined;
    }

    const timer = setTimeout(() => {
      dispatch(clearLeaveMessages());
    }, 4000);

    return () => clearTimeout(timer);
  }, [successMessage, error, dispatch]);

  /* =========================
     LEAVE DATA FOR TABLE
  ========================= */

  const leaveData = useMemo(() => {
    return requests.map((leave) => ({
      id: leave.id,

      leaveType:
        leave.leaveType ||
        leave.leave_type ||
        "",

      fromDate: formatDate(
        leave.fromDate || leave.from_date
      ),

      toDate: formatDate(
        leave.toDate || leave.to_date
      ),

      days: Number(leave.days || 0),

      reason: leave.reason || "",

      rejectionReason:
        leave.rejectionReason ||
        leave.rejection_reason ||
        "",

      appliedOn: formatDateTime(
        leave.appliedOn ||
          leave.applied_on
      ),

      status: leave.status || "Pending",
    }));
  }, [requests]);

  /* =========================
     FILTER DATA
  ========================= */

  const filteredLeaves = useMemo(() => {
    const searchValue =
      search.trim().toLowerCase();

    return leaveData.filter((leave) => {
      const matchesSearch =
        !searchValue ||
        leave.leaveType
          .toLowerCase()
          .includes(searchValue) ||
        leave.reason
          .toLowerCase()
          .includes(searchValue) ||
        leave.rejectionReason
          .toLowerCase()
          .includes(searchValue);

      const matchesStatus =
        statusFilter === "All" ||
        leave.status === statusFilter;

      return (
        matchesSearch &&
        matchesStatus
      );
    });
  }, [
    leaveData,
    search,
    statusFilter,
  ]);

  /* =========================
     BALANCE HELPER
  ========================= */

  const getBalance = (leaveType) => {
    return balances.find(
      (item) =>
        String(
          item.leaveType ||
            item.leave_type ||
            ""
        ).toLowerCase() ===
        leaveType.toLowerCase()
    );
  };

  const casualLeave =
    getBalance("Casual Leave");

  const sickLeave =
    getBalance("Sick Leave");

  const unpaidLeave =
    getBalance("Unpaid Leave");

  const getAllocatedDays = (balance) =>
    Number(
      balance?.allocated ??
        balance?.annualAllocation ??
        balance?.total ??
        0
    );

  /* =========================
     FORM HANDLER
  ========================= */

  const handleChange = (event) => {
    const { name, value } =
      event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  /* =========================
     CALCULATE DAYS
  ========================= */

  const calculateDays = () => {
    if (
      !formData.fromDate ||
      !formData.toDate
    ) {
      return 0;
    }

    const from = new Date(
      `${formData.fromDate}T00:00:00`
    );

    const to = new Date(
      `${formData.toDate}T00:00:00`
    );

    if (to < from) {
      return 0;
    }

    const difference =
      Math.ceil(
        (to.getTime() -
          from.getTime()) /
          (1000 * 60 * 60 * 24)
      ) + 1;

    return difference;
  };

  /* =========================
     RESET FORM
  ========================= */

  const resetForm = () => {
    setFormData({
      leaveType: "",
      fromDate: "",
      toDate: "",
      duration: "",
      reason: "",
    });
  };

  /* =========================
     CLOSE DIALOG
  ========================= */

  const handleCloseDialog = () => {
    if (actionLoading) {
      return;
    }

    resetForm();
    setOpenDialog(false);
  };

  /* =========================
     SUBMIT LEAVE
  ========================= */

  const handleSubmit = async () => {
    const days = calculateDays();

    if (
      !formData.leaveType ||
      !formData.fromDate ||
      !formData.toDate ||
      !formData.reason.trim() ||
      days <= 0
    ) {
      return;
    }

    try {
      await dispatch(
        applyLeave({
          leaveType:
            formData.leaveType,

          fromDate:
            formData.fromDate,

          toDate:
            formData.toDate,

          reason:
            formData.reason.trim(),
        })
      ).unwrap();

      resetForm();
      setOpenDialog(false);

      dispatch(getMyLeave());
    } catch (submitError) {
      // Error is handled by Redux.
    }
  };

  /* =========================
     CANCEL LEAVE
  ========================= */

  const handleCancelLeave = async (id) => {
    if (!id || actionLoading) {
      return;
    }

    try {
      await dispatch(
        cancelLeave(id)
      ).unwrap();

      dispatch(getMyLeave());
    } catch (cancelError) {
      // Error is handled by Redux.
    }
  };

  /* =========================
     LEAVE TYPE OPTIONS
  ========================= */

  const leaveTypeOptions =
    leaveTypes.length > 0
      ? leaveTypes
      : balances;
  const employeeLeaveTypeOptions = leaveTypeOptions.filter((type) => {
    const name = String(
      type.name ||
        type.leaveType ||
        type.leave_type ||
        ""
    )
      .trim()
      .toLowerCase();

    const code = String(type.code || "").trim().toUpperCase();
    return name !== "unpaid leave" && !["UL", "UNPAID"].includes(code);
  });

  /* =========================
     RENDER
  ========================= */

  return (
    <Box
      sx={{
        width: "100%",
        minHeight: "100%",
        p: 0,
      }}
    >
      {/* =========================
          HEADER
      ========================= */}

      <Card
        sx={{
          mb: 2.5,
          p: {
            xs: 2,
            sm: 2.5,
          },
          borderRadius: 3,
          border:
            "1px solid #e3ebe6",
          background:
            "linear-gradient(135deg, #ffffff 0%, #f7fbf9 100%)",
          boxShadow:
            "0 8px 30px rgba(42, 67, 56, 0.05)",
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: {
              xs: "flex-start",
              sm: "center",
            },
            justifyContent:
              "space-between",
            gap: 2,
            flexWrap: "wrap",
          }}
        >
          <Stack
            direction="row"
            spacing={1.5}
            alignItems="center"
          >
            <Box
              sx={{
                width: 48,
                height: 48,
                borderRadius: 2,
                display: "flex",
                alignItems: "center",
                justifyContent:
                  "center",
                backgroundColor:
                  "#e9f5ef",
                color: "#2f7e5d",
                flexShrink: 0,
              }}
            >
              <GroupsOutlinedIcon
                sx={{ fontSize: 25 }}
              />
            </Box>

            <Box>
              <Typography
                component="h3"
                sx={{
                  color: "#1d2f2a",
                  fontSize: {
                    xs: 21,
                    sm: 25,
                  },
                  fontWeight: 800,
                  letterSpacing:
                    "-0.03em",
                  lineHeight: 1.2,
                }}
              >
                My Leave
              </Typography>

              <Typography
                sx={{
                  color: "#7f8e89",
                  fontSize: 12.5,
                  mt: 0.5,
                  lineHeight: 1.5,
                }}
              >
                Manage your leave
                requests and leave
                balance
              </Typography>
            </Box>
          </Stack>

          <Button
            variant="contained"
            startIcon={
              <AddOutlinedIcon />
            }
            onClick={() =>
              setOpenDialog(true)
            }
            sx={{
              minHeight: 40,
              px: 2,
              borderRadius: 2,
              backgroundColor:
                "#2f7e5d",
              textTransform:
                "none",
              fontSize: 12,
              fontWeight: 700,
              boxShadow:
                "0 6px 16px rgba(47, 126, 93, 0.18)",

              "&:hover": {
                backgroundColor:
                  "#26694d",
                boxShadow:
                  "0 8px 20px rgba(47, 126, 93, 0.22)",
              },
            }}
          >
            Apply Leave
          </Button>
        </Box>
      </Card>

      {/* =========================
          SUCCESS / ERROR
      ========================= */}

      {successMessage && (
        <Alert
          severity="success"
          onClose={() =>
            dispatch(
              clearLeaveMessages()
            )
          }
          sx={{
            mb: 2,
            borderRadius: 2,
          }}
        >
          {successMessage}
        </Alert>
      )}

      {error && (
        <Alert
          severity="error"
          onClose={() =>
            dispatch(
              clearLeaveMessages()
            )
          }
          sx={{
            mb: 2,
            borderRadius: 2,
          }}
        >
          {error}
        </Alert>
      )}

      {/* =========================
          SUMMARY CARDS
      ========================= */}

      <Grid
        container
        spacing={2}
        sx={{ mb: 3 }}
      >
        <SummaryCard
          title="Total Leave"
          value={summary.total}
          subtitle="Annual allocation"
          icon={
            <BeachAccessOutlinedIcon />
          }
          iconColor="#1976D2"
        />

        <SummaryCard
          title="Used Leave"
          value={summary.used}
          subtitle="Leave already used"
          icon={
            <EventAvailableOutlinedIcon />
          }
          iconColor="#27AE61"
        />

        <SummaryCard
          title="Remaining"
          value={summary.remaining}
          subtitle="Available balance"
          icon={
            <CalendarMonthOutlinedIcon />
          }
          iconColor="#2C5BFD"
        />

        <SummaryCard
          title="Pending Requests"
          value={summary.pending}
          subtitle="Awaiting approval"
          icon={
            <PendingActionsOutlinedIcon />
          }
          iconColor="#EF9B4E"
        />
      </Grid>

      {/* =========================
          LEAVE BALANCE
      ========================= */}

      <Paper
        elevation={0}
        sx={{
          border:
            `1px solid ${BORDER_COLOR}`,
          borderRadius: "12px",
          backgroundColor: "#fff",
          mb: 3,
          overflow: "hidden",
        }}
      >
        <Box sx={{ p: 2.5 }}>
          <Typography
            sx={{
              fontSize: "16px",
              fontWeight: 700,
              color: TEXT_PRIMARY,
              mb: 2,
            }}
          >
            Leave Balance
          </Typography>

<Grid container spacing={2}>
  {/* =====================================================
      CASUAL LEAVE
  ====================================================== */}
  <Grid item xs={12} sm={6} md={4}>
    <Box
      sx={{
        position: "relative",
        height: "100%",
        p: 2.2,
        borderRadius: "16px",
        border: `1px solid ${BORDER_COLOR}`,
        background:
          "linear-gradient(145deg, #FFFFFF 0%, #F8FBFF 100%)",
        overflow: "hidden",
        transition: "all 0.25s ease",

        "&:hover": {
          transform: "translateY(-3px)",
          boxShadow:
            "0 10px 25px rgba(37, 99, 235, 0.08)",
          borderColor: "#C9DBFF",
        },

        "&::after": {
          content: '""',
          position: "absolute",
          width: 90,
          height: 90,
          borderRadius: "50%",
          backgroundColor:
            "rgba(37, 99, 235, 0.05)",
          right: -35,
          top: -35,
        },
      }}
    >
      <Stack spacing={1.4}>
        {/* HEADER */}
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="space-between"
        >
          <Stack
            direction="row"
            alignItems="center"
            spacing={1}
          >
            <Box
              sx={{
                width: 38,
                height: 38,
                borderRadius: "11px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: "#E8F1FF",
                color: "#2563EB",
              }}
            >
              <EventAvailableRoundedIcon
                sx={{ fontSize: 20 }}
              />
            </Box>

            <Box>
              <Typography
                sx={{
                  fontSize: "13px",
                  fontWeight: 700,
                  color: TEXT_PRIMARY,
                }}
              >
                Casual Leave
              </Typography>

              <Typography
                sx={{
                  fontSize: "10px",
                  color: TEXT_SECONDARY,
                }}
              >
                Annual balance
              </Typography>
            </Box>
          </Stack>

          <Chip
            label="CL"
            size="small"
            sx={{
              height: 24,
              borderRadius: "7px",
              fontSize: "10px",
              fontWeight: 700,
              color: "#2563EB",
              backgroundColor: "#E8F1FF",
            }}
          />
        </Stack>

        {/* BALANCE */}
        <Box>
          <Typography
            sx={{
              fontSize: "26px",
              fontWeight: 800,
              lineHeight: 1.1,
              color: TEXT_PRIMARY,
            }}
          >
            {casualLeave
              ? Number(
                  casualLeave.remaining ?? 0
                )
              : 0}
            <Typography
              component="span"
              sx={{
                fontSize: "13px",
                fontWeight: 500,
                color: TEXT_SECONDARY,
                ml: 0.5,
              }}
            >
              /{" "}
              {casualLeave
                ? getAllocatedDays(
                    casualLeave
                  )
                : 0}{" "}
              days
            </Typography>
          </Typography>

          <Typography
            sx={{
              fontSize: "11px",
              color: TEXT_SECONDARY,
              mt: 0.5,
            }}
          >
            {casualLeave
              ? `${Number(
                  casualLeave.remaining ?? 0
                )} days remaining`
              : "0 days remaining"}
          </Typography>
        </Box>

        {/* PROGRESS */}
        <Box>
          <Box
            sx={{
              height: 6,
              borderRadius: "20px",
              backgroundColor: "#E8EEF7",
              overflow: "hidden",
            }}
          >
            <Box
              sx={{
                height: "100%",
                width: `${
                  casualLeave &&
                  Number(
                    getAllocatedDays(
                      casualLeave
                    )
                  ) > 0
                    ? Math.min(
                        100,
                        (Number(
                          casualLeave.remaining ??
                            0
                        ) /
                          Number(
                            getAllocatedDays(
                              casualLeave
                            )
                          )) *
                          100
                      )
                    : 0
                }%`,
                borderRadius: "20px",
                background:
                  "linear-gradient(90deg, #2563EB, #60A5FA)",
                transition:
                  "width 0.4s ease",
              }}
            />
          </Box>

          <Stack
            direction="row"
            justifyContent="space-between"
            sx={{ mt: 0.7 }}
          >
            <Typography
              sx={{
                fontSize: "9px",
                color: TEXT_SECONDARY,
              }}
            >
              Remaining
            </Typography>

            <Typography
              sx={{
                fontSize: "9px",
                color: TEXT_SECONDARY,
              }}
            >
              Allocated
            </Typography>
          </Stack>
        </Box>
      </Stack>
    </Box>
  </Grid>

  {/* =====================================================
      SICK LEAVE
  ====================================================== */}
  <Grid item xs={12} sm={6} md={4}>
    <Box
      sx={{
        position: "relative",
        height: "100%",
        p: 2.2,
        borderRadius: "16px",
        border: `1px solid ${BORDER_COLOR}`,
        background:
          "linear-gradient(145deg, #FFFFFF 0%, #FFF9F9 100%)",
        overflow: "hidden",
        transition: "all 0.25s ease",

        "&:hover": {
          transform: "translateY(-3px)",
          boxShadow:
            "0 10px 25px rgba(220, 38, 38, 0.08)",
          borderColor: "#FFD0D0",
        },

        "&::after": {
          content: '""',
          position: "absolute",
          width: 90,
          height: 90,
          borderRadius: "50%",
          backgroundColor:
            "rgba(220, 38, 38, 0.05)",
          right: -35,
          top: -35,
        },
      }}
    >
      <Stack spacing={1.4}>
        {/* HEADER */}
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="space-between"
        >
          <Stack
            direction="row"
            alignItems="center"
            spacing={1}
          >
            <Box
              sx={{
                width: 38,
                height: 38,
                borderRadius: "11px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: "#FFF0F0",
                color: "#DC2626",
              }}
            >
              <EventAvailableRoundedIcon
                sx={{ fontSize: 20 }}
              />
            </Box>

            <Box>
              <Typography
                sx={{
                  fontSize: "13px",
                  fontWeight: 700,
                  color: TEXT_PRIMARY,
                }}
              >
                Sick Leave
              </Typography>

              <Typography
                sx={{
                  fontSize: "10px",
                  color: TEXT_SECONDARY,
                }}
              >
                Annual balance
              </Typography>
            </Box>
          </Stack>

          <Chip
            label="SL"
            size="small"
            sx={{
              height: 24,
              borderRadius: "7px",
              fontSize: "10px",
              fontWeight: 700,
              color: "#DC2626",
              backgroundColor: "#FFF0F0",
            }}
          />
        </Stack>

        {/* BALANCE */}
        <Box>
          <Typography
            sx={{
              fontSize: "26px",
              fontWeight: 800,
              lineHeight: 1.1,
              color: TEXT_PRIMARY,
            }}
          >
            {sickLeave
              ? Number(
                  sickLeave.remaining ?? 0
                )
              : 0}

            <Typography
              component="span"
              sx={{
                fontSize: "13px",
                fontWeight: 500,
                color: TEXT_SECONDARY,
                ml: 0.5,
              }}
            >
              /{" "}
              {sickLeave
                ? getAllocatedDays(
                    sickLeave
                  )
                : 0}{" "}
              days
            </Typography>
          </Typography>

          <Typography
            sx={{
              fontSize: "11px",
              color: TEXT_SECONDARY,
              mt: 0.5,
            }}
          >
            {sickLeave
              ? `${Number(
                  sickLeave.remaining ?? 0
                )} days remaining`
              : "0 days remaining"}
          </Typography>
        </Box>

        {/* PROGRESS */}
        <Box>
          <Box
            sx={{
              height: 6,
              borderRadius: "20px",
              backgroundColor: "#F8E4E4",
              overflow: "hidden",
            }}
          >
            <Box
              sx={{
                height: "100%",
                width: `${
                  sickLeave &&
                  Number(
                    getAllocatedDays(
                      sickLeave
                    )
                  ) > 0
                    ? Math.min(
                        100,
                        (Number(
                          sickLeave.remaining ??
                            0
                        ) /
                          Number(
                            getAllocatedDays(
                              sickLeave
                            )
                          )) *
                          100
                      )
                    : 0
                }%`,
                borderRadius: "20px",
                background:
                  "linear-gradient(90deg, #DC2626, #F87171)",
                transition:
                  "width 0.4s ease",
              }}
            />
          </Box>

          <Stack
            direction="row"
            justifyContent="space-between"
            sx={{ mt: 0.7 }}
          >
            <Typography
              sx={{
                fontSize: "9px",
                color: TEXT_SECONDARY,
              }}
            >
              Remaining
            </Typography>

            <Typography
              sx={{
                fontSize: "9px",
                color: TEXT_SECONDARY,
              }}
            >
              Allocated
            </Typography>
          </Stack>
        </Box>
      </Stack>
    </Box>
  </Grid>

  {/* =====================================================
      UNPAID LEAVE
  ====================================================== */}
  <Grid item xs={12} sm={6} md={4}>
    <Box
      sx={{
        position: "relative",
        height: "100%",
        p: 2.2,
        borderRadius: "16px",
        border: `1px solid ${BORDER_COLOR}`,
        background:
          "linear-gradient(145deg, #FFFFFF 0%, #FFFCF5 100%)",
        overflow: "hidden",
        transition: "all 0.25s ease",

        "&:hover": {
          transform: "translateY(-3px)",
          boxShadow:
            "0 10px 25px rgba(245, 158, 11, 0.08)",
          borderColor: "#F8DFA5",
        },

        "&::after": {
          content: '""',
          position: "absolute",
          width: 90,
          height: 90,
          borderRadius: "50%",
          backgroundColor:
            "rgba(245, 158, 11, 0.06)",
          right: -35,
          top: -35,
        },
      }}
    >
      <Stack spacing={1.4}>
        {/* HEADER */}
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="space-between"
        >
          <Stack
            direction="row"
            alignItems="center"
            spacing={1}
          >
            <Box
              sx={{
                width: 38,
                height: 38,
                borderRadius: "11px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: "#FFF7E6",
                color: "#D97706",
              }}
            >
              <EventAvailableRoundedIcon
                sx={{ fontSize: 20 }}
              />
            </Box>

            <Box>
              <Typography
                sx={{
                  fontSize: "13px",
                  fontWeight: 700,
                  color: TEXT_PRIMARY,
                }}
              >
                Unpaid Leave
              </Typography>

              <Typography
                sx={{
                  fontSize: "10px",
                  color: TEXT_SECONDARY,
                }}
              >
                Salary deduction
              </Typography>
            </Box>
          </Stack>

          <Chip
            label="UL"
            size="small"
            sx={{
              height: 24,
              borderRadius: "7px",
              fontSize: "10px",
              fontWeight: 700,
              color: "#B45309",
              backgroundColor: "#FFF3D6",
            }}
          />
        </Stack>

        {/* DEDUCTION BADGE */}

        <Box>
          <Chip
            label="Salary deduction"
            size="small"
            sx={{
              height: 24,
              borderRadius: "7px",
              fontSize: "10px",
              fontWeight: 600,
              color: "#B45309",
              backgroundColor: "#FFF3D6",
              border:
                "1px solid #F9E3B1",
            }}
          />
        </Box>

        {/* ALLOCATION */}

        <Box>
          <Typography
            sx={{
              fontSize: "26px",
              fontWeight: 800,
              lineHeight: 1.1,
              color: TEXT_PRIMARY,
            }}
          >
            {getAllocatedDays(
              unpaidLeave
            )}

            <Typography
              component="span"
              sx={{
                fontSize: "13px",
                fontWeight: 500,
                color: TEXT_SECONDARY,
                ml: 0.5,
              }}
            >
              days / year
            </Typography>
          </Typography>

          <Typography
            sx={{
              fontSize: "10px",
              lineHeight: 1.5,
              color: TEXT_SECONDARY,
              mt: 0.6,
              maxWidth: 260,
            }}
          >
            Configured by your administrator.
            Approved leave is deducted from
            salary.
          </Typography>
        </Box>

        {/* INFO LINE */}

        <Box
          sx={{
            px: 1,
            py: 0.8,
            borderRadius: "8px",
            backgroundColor:
              "#FFF9ED",
            border:
              "1px solid #F7E8C5",
          }}
        >
          <Typography
            sx={{
              fontSize: "9px",
              color: "#9A6B24",
              fontWeight: 500,
            }}
          >
            No regular balance is maintained
            for unpaid leave.
          </Typography>
        </Box>
      </Stack>
    </Box>
  </Grid>
</Grid>

        </Box>
      </Paper>

      {/* =========================
          LEAVE HISTORY
      ========================= */}

      <Paper
        elevation={0}
        sx={{
          border:
            "1px solid #e5ece8",
          borderRadius: "16px",
          backgroundColor: "#fff",
          overflow: "hidden",
          boxShadow:
            "0 8px 30px rgba(36, 58, 48, 0.055)",
        }}
      >
        {/* TABLE HEADER */}

        <Box
          sx={{
            minHeight: 74,
            px: {
              xs: 2,
              md: 2.5,
            },
            py: 1.8,
            display: "flex",
            alignItems: {
              xs: "flex-start",
              md: "center",
            },
            justifyContent:
              "space-between",
            gap: 2,
            flexDirection: {
              xs: "column",
              md: "row",
            },
            borderBottom:
              "1px solid #edf1ef",
            background:
              "linear-gradient(180deg, #ffffff 0%, #fbfdfc 100%)",
          }}
        >
          <Box>
            <Typography
              sx={{
                color: "#24362f",
                fontSize: "15px",
                fontWeight: 700,
                lineHeight: 1.3,
              }}
            >
              Leave History
            </Typography>

            <Typography
              sx={{
                color: "#899791",
                fontSize: "11px",
                mt: 0.35,
              }}
            >
              View all your leave
              requests
            </Typography>
          </Box>

          <Box
            sx={{
              display: "flex",
              gap: 1,
              width: {
                xs: "100%",
                md: "auto",
              },
            }}
          >
            <TextField
              size="small"
              placeholder="Search leave..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              sx={{
                minWidth: {
                  xs: 0,
                  sm: 220,
                },
                flex: {
                  xs: 1,
                  md: "unset",
                },
                "& .MuiOutlinedInput-root":
                  {
                    borderRadius:
                      "9px",
                    backgroundColor:
                      "#fff",
                    fontSize: "12px",

                    "& fieldset": {
                      borderColor:
                        "#dfe9e3",
                    },
                  },
              }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchOutlinedIcon
                      sx={{
                        fontSize: 19,
                        color:
                          "#9CA3AF",
                      }}
                    />
                  </InputAdornment>
                ),
              }}
            />

            <TextField
              select
              size="small"
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(
                  e.target.value
                )
              }
              sx={{
                minWidth: 120,

                "& .MuiOutlinedInput-root":
                  {
                    borderRadius:
                      "9px",
                    backgroundColor:
                      "#fff",
                    fontSize: "12px",

                    "& fieldset": {
                      borderColor:
                        "#dfe9e3",
                    },
                  },
              }}
            >
              <MenuItem value="All">
                All
              </MenuItem>

              <MenuItem value="Approved">
                Approved
              </MenuItem>

              <MenuItem value="Pending">
                Pending
              </MenuItem>

              <MenuItem value="Rejected">
                Rejected
              </MenuItem>

              <MenuItem value="Cancelled">
                Cancelled
              </MenuItem>
            </TextField>
          </Box>
        </Box>

        {/* =========================
            LOADING
        ========================= */}

        {loading ? (
          <Box
            sx={{
              py: 8,
              display: "flex",
              justifyContent:
                "center",
              alignItems: "center",
            }}
          >
            <CircularProgress
              size={30}
              sx={{
                color: "#2f7e5d",
              }}
            />
          </Box>
        ) : (
          <>
            {/* =========================
                DESKTOP TABLE
            ========================= */}

            <Box
              sx={{
                width: "100%",
                overflowX: "auto",
                display: {
                  xs: "none",
                  md: "block",
                },
              }}
            >
              <Box
                component="table"
                sx={{
                  width: "100%",
                  borderCollapse:
                    "collapse",

                  "& th": {
                    textAlign: "left",
                    padding:
                      "13px 16px",
                    fontSize: "10px",
                    fontWeight: 700,
                    color: "#708078",
                    letterSpacing:
                      "0.055em",
                    textTransform:
                      "uppercase",
                    backgroundColor:
                      "#f8faf9",
                    borderBottom:
                      "1px solid #e9efec",
                    whiteSpace:
                      "nowrap",
                  },

                  "& td": {
                    padding:
                      "14px 16px",
                    fontSize: "13px",
                    color: "#32473d",
                    borderBottom:
                      "1px solid #f0f3f1",
                    whiteSpace:
                      "nowrap",
                  },

                  "& tbody tr:last-child td":
                    {
                      borderBottom:
                        "none",
                    },

                  "& tbody tr:hover": {
                    backgroundColor:
                      "#fbfdfc",
                  },
                }}
              >
                <thead>
                  <tr>
                    <th>Leave Type</th>
                    <th>Duration</th>
                    <th>Days</th>
                    <th>Reason</th>
                    <th>Applied On</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredLeaves.length >
                  0 ? (
                    filteredLeaves.map(
                      (leave) => (
                        <tr
                          key={leave.id}
                        >
                          <td>
                            <Typography
                              sx={{
                                fontSize:
                                  "13px",
                                fontWeight:
                                  700,
                                color:
                                  "#2d4038",
                              }}
                            >
                              {
                                leave.leaveType
                              }
                            </Typography>
                          </td>

                          <td>
                            {leave.fromDate ===
                            leave.toDate ? (
                              leave.fromDate
                            ) : (
                              <>
                                {
                                  leave.fromDate
                                }{" "}
                                -{" "}
                                {
                                  leave.toDate
                                }
                              </>
                            )}
                          </td>

                          <td>
                            {leave.days}
                          </td>

                          <td
                            style={{
                              maxWidth: 220,
                              whiteSpace:
                                "normal",
                            }}
                          >
                            {
                              leave.reason
                            }
                            {leave.status === "Rejected" &&
                              leave.rejectionReason && (
                                <Box
                                  sx={{
                                    mt: 1,
                                    p: 1,
                                    borderRadius: "6px",
                                    backgroundColor: "#FFF5F5",
                                    color: "#B42318",
                                  }}
                                >
                                  <Typography
                                    sx={{
                                      fontSize: "10px",
                                      fontWeight: 700,
                                      mb: 0.25,
                                    }}
                                  >
                                    Admin rejection reason
                                  </Typography>
                                  <Typography
                                    sx={{
                                      fontSize: "12px",
                                      whiteSpace: "normal",
                                    }}
                                  >
                                    {leave.rejectionReason}
                                  </Typography>
                                </Box>
                              )}
                          </td>

                          <td>
                            {
                              leave.appliedOn
                            }
                          </td>

                          <td>
                            <StatusChip
                              status={
                                leave.status
                              }
                            />
                          </td>

                          <td>
                            {leave.status ===
                              "Pending" && (
                              <Button
                                size="small"
                                disabled={
                                  actionLoading
                                }
                                onClick={() =>
                                  handleCancelLeave(
                                    leave.id
                                  )
                                }
                                sx={{
                                  textTransform:
                                    "none",
                                  fontSize:
                                    "12px",
                                  color:
                                    "#EB5757",
                                  fontWeight:
                                    600,
                                  minWidth:
                                    "auto",
                                }}
                              >
                                {actionLoading ? (
                                  <CircularProgress
                                    size={
                                      16
                                    }
                                  />
                                ) : (
                                  "Cancel"
                                )}
                              </Button>
                            )}
                          </td>
                        </tr>
                      )
                    )
                  ) : (
                    <tr>
                      <td colSpan={7}>
                        <Box
                          sx={{
                            py: 5,
                            textAlign:
                              "center",
                          }}
                        >
                          <EventBusyOutlinedIcon
                            sx={{
                              fontSize:
                                40,
                              color:
                                "#CBD5E1",
                              mb: 1,
                            }}
                          />

                          <Typography
                            sx={{
                              fontSize:
                                "14px",
                              fontWeight:
                                600,
                              color:
                                "#2d4038",
                            }}
                          >
                            No leave
                            records
                            found
                          </Typography>

                          <Typography
                            sx={{
                              fontSize:
                                "12px",
                              color:
                                TEXT_SECONDARY,
                              mt: 0.5,
                            }}
                          >
                            Try changing
                            your search
                            or filter
                          </Typography>
                        </Box>
                      </td>
                    </tr>
                  )}
                </tbody>
              </Box>
            </Box>

            {/* =========================
                MOBILE CARDS
            ========================= */}

            <Box
              sx={{
                display: {
                  xs: "block",
                  md: "none",
                },
              }}
            >
              {filteredLeaves.length >
              0 ? (
                filteredLeaves.map(
                  (leave) => (
                    <Box
                      key={leave.id}
                      sx={{
                        p: 2,
                        borderBottom:
                          `1px solid ${BORDER_COLOR}`,
                      }}
                    >
                      <Box
                        sx={{
                          display:
                            "flex",
                          alignItems:
                            "flex-start",
                          justifyContent:
                            "space-between",
                          gap: 1,
                          mb: 1.5,
                        }}
                      >
                        <Box>
                          <Typography
                            sx={{
                              fontSize:
                                "14px",
                              fontWeight:
                                600,
                              color:
                                TEXT_PRIMARY,
                            }}
                          >
                            {
                              leave.leaveType
                            }
                          </Typography>

                          <Typography
                            sx={{
                              fontSize:
                                "11px",
                              color:
                                "#899791",
                              mt: 0.3,
                            }}
                          >
                            Applied on{" "}
                            {
                              leave.appliedOn
                            }
                          </Typography>
                        </Box>

                        <StatusChip
                          status={
                            leave.status
                          }
                        />
                      </Box>

                      <Grid
                        container
                        spacing={1.5}
                      >
                        <Grid
                          item
                          xs={6}
                        >
                          <Typography
                            sx={{
                              fontSize:
                                "11px",
                              color:
                                "#899791",
                            }}
                          >
                            Duration
                          </Typography>

                          <Typography
                            sx={{
                              fontSize:
                                "12px",
                              fontWeight:
                                600,
                              mt: 0.3,
                            }}
                          >
                            {leave.fromDate ===
                            leave.toDate
                              ? leave.fromDate
                              : `${leave.fromDate} - ${leave.toDate}`}
                          </Typography>
                        </Grid>

                        <Grid
                          item
                          xs={6}
                        >
                          <Typography
                            sx={{
                              fontSize:
                                "11px",
                              color:
                                TEXT_SECONDARY,
                            }}
                          >
                            Days
                          </Typography>

                          <Typography
                            sx={{
                              fontSize:
                                "12px",
                              fontWeight:
                                600,
                              mt: 0.3,
                            }}
                          >
                            {
                              leave.days
                            }{" "}
                            day
                            {leave.days >
                            1
                              ? "s"
                              : ""}
                          </Typography>
                        </Grid>

                        <Grid
                          item
                          xs={12}
                        >
                          <Typography
                            sx={{
                              fontSize:
                                "11px",
                              color:
                                TEXT_SECONDARY,
                            }}
                          >
                            Reason
                          </Typography>

                          <Typography
                            sx={{
                              fontSize:
                                "12px",
                              mt: 0.3,
                            }}
                          >
                            {
                              leave.reason
                            }
                          </Typography>
                        </Grid>

                        {leave.status === "Rejected" &&
                          leave.rejectionReason && (
                            <Grid item xs={12}>
                              <Alert
                                severity="error"
                                sx={{
                                  py: 0,
                                  "& .MuiAlert-message": {
                                    width: "100%",
                                  },
                                }}
                              >
                                <Typography
                                  sx={{
                                    fontSize: "11px",
                                    fontWeight: 700,
                                    mb: 0.25,
                                  }}
                                >
                                  Admin rejection reason
                                </Typography>
                                <Typography sx={{ fontSize: "12px" }}>
                                  {leave.rejectionReason}
                                </Typography>
                              </Alert>
                            </Grid>
                          )}
                      </Grid>

                      {leave.status ===
                        "Pending" && (
                        <Button
                          size="small"
                          disabled={
                            actionLoading
                          }
                          onClick={() =>
                            handleCancelLeave(
                              leave.id
                            )
                          }
                          sx={{
                            mt: 1.5,
                            textTransform:
                              "none",
                            color:
                              "#EB5757",
                            fontSize:
                              "12px",
                            fontWeight:
                              600,
                          }}
                        >
                          Cancel Request
                        </Button>
                      )}
                    </Box>
                  )
                )
              ) : (
                <Box
                  sx={{
                    py: 5,
                    textAlign:
                      "center",
                  }}
                >
                  <EventBusyOutlinedIcon
                    sx={{
                      fontSize: 40,
                      color:
                        "#CBD5E1",
                    }}
                  />

                  <Typography
                    sx={{
                      fontSize:
                        "14px",
                      fontWeight: 600,
                      mt: 1,
                    }}
                  >
                    No leave records
                    found
                  </Typography>
                </Box>
              )}
            </Box>
          </>
        )}
      </Paper>

      {/* =========================
          APPLY LEAVE DIALOG
      ========================= */}

      <Dialog
        open={openDialog}
        onClose={
          handleCloseDialog
        }
        fullWidth
        maxWidth="sm"
        PaperProps={{
          sx: {
            borderRadius: "12px",
          },
        }}
      >
        <DialogTitle
          sx={{
            px: 3,
            py: 2,
            fontSize: "18px",
            fontWeight: 700,
            color: TEXT_PRIMARY,
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems:
                "center",
              justifyContent:
                "space-between",
            }}
          >
            <Box>
              <Typography
                sx={{
                  fontSize:
                    "18px",
                  fontWeight: 700,
                }}
              >
                Apply Leave
              </Typography>

              <Typography
                sx={{
                  fontSize:
                    "12px",
                  color:
                    TEXT_SECONDARY,
                  mt: 0.3,
                }}
              >
                Submit a new leave
                request
              </Typography>
            </Box>

            <IconButton
              onClick={
                handleCloseDialog
              }
              size="small"
              disabled={
                actionLoading
              }
            >
              <CloseOutlinedIcon fontSize="small" />
            </IconButton>
          </Box>
        </DialogTitle>

        <Divider />

        <DialogContent
          sx={{
            px: 3,
            py: 3,
          }}
        >
          <Grid
            container
            spacing={2}
          >
            {/* LEAVE TYPE */}

            <Grid item xs={12}>
              <TextField
                fullWidth
                select
                required
                size="small"
                label="Leave Type"
                name="leaveType"
                value={
                  formData.leaveType
                }
                onChange={
                  handleChange
                }
              >
                {employeeLeaveTypeOptions.map(
                  (type) => {
                    const name =
                      type.name ||
                      type.leaveType ||
                      type.leave_type;

                    return (
                      <MenuItem
                        key={
                          type.id ||
                          name
                        }
                        value={name}
                      >
                        {name}
                      </MenuItem>
                    );
                  }
                )}
              </TextField>
            </Grid>

            {/* FROM DATE */}

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                required
                size="small"
                type="date"
                label="From Date"
                name="fromDate"
                value={
                  formData.fromDate
                }
                onChange={
                  handleChange
                }
                InputLabelProps={{
                  shrink: true,
                }}
                inputProps={{
                  min:
                    new Date()
                      .toISOString()
                      .split("T")[0],
                }}
              />
            </Grid>

            {/* TO DATE */}

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                required
                size="small"
                type="date"
                label="To Date"
                name="toDate"
                value={
                  formData.toDate
                }
                onChange={
                  handleChange
                }
                InputLabelProps={{
                  shrink: true,
                }}
                inputProps={{
                  min:
                    formData.fromDate ||
                    new Date()
                      .toISOString()
                      .split("T")[0],
                }}
              />
            </Grid>

            {/* DURATION */}

            {calculateDays() >
              0 && (
              <Grid item xs={12}>
                <Box
                  sx={{
                    p: 1.5,
                    borderRadius:
                      "8px",
                    backgroundColor:
                      "#F0F7FF",
                    border:
                      "1px solid #D8E9FC",
                    display:
                      "flex",
                    alignItems:
                      "center",
                    gap: 1,
                  }}
                >
                  <CalendarMonthOutlinedIcon
                    sx={{
                      fontSize:
                        19,
                      color:
                        PRIMARY_COLOR,
                    }}
                  />

                  <Typography
                    sx={{
                      fontSize:
                        "13px",
                      color:
                        TEXT_PRIMARY,
                    }}
                  >
                    Leave
                    duration:
                    <strong>
                      {" "}
                      {
                        calculateDays()
                      }{" "}
                      day
                      {calculateDays() >
                      1
                        ? "s"
                        : ""}
                    </strong>
                  </Typography>
                </Box>
              </Grid>
            )}

            {/* INVALID DATE */}

            {formData.fromDate &&
              formData.toDate &&
              calculateDays() <=
                0 && (
                <Grid
                  item
                  xs={12}
                >
                  <Alert
                    severity="error"
                    sx={{
                      py: 0.5,
                      fontSize:
                        "12px",
                    }}
                  >
                    To date must be
                    greater than or
                    equal to From
                    date.
                  </Alert>
                </Grid>
              )}

            {/* REASON */}

            <Grid item xs={12}>
              <TextField
                fullWidth
                required
                multiline
                rows={4}
                size="small"
                label="Reason"
                name="reason"
                placeholder="Enter reason for leave"
                value={
                  formData.reason
                }
                onChange={
                  handleChange
                }
              />
            </Grid>
          </Grid>
        </DialogContent>

        <Divider />

        <DialogActions
          sx={{
            px: 3,
            py: 2,
            gap: 1,
          }}
        >
          <Button
            onClick={
              handleCloseDialog
            }
            disabled={
              actionLoading
            }
            sx={{
              textTransform:
                "none",
              color:
                TEXT_SECONDARY,
              fontWeight: 600,
            }}
          >
            Cancel
          </Button>

          <Button
            variant="contained"
            onClick={
              handleSubmit
            }
            disabled={
              actionLoading ||
              !formData.leaveType ||
              !formData.fromDate ||
              !formData.toDate ||
              !formData.reason.trim() ||
              calculateDays() <= 0
            }
            sx={{
              textTransform:
                "none",
              borderRadius:
                "8px",
              px: 2.5,
              fontWeight: 600,
              boxShadow: "none",
              backgroundColor:
                PRIMARY_COLOR,

              "&:hover": {
                backgroundColor:
                  PRIMARY_COLOR,
                boxShadow:
                  "none",
              },
            }}
          >
            {actionLoading ? (
              <>
                <CircularProgress
                  size={17}
                  sx={{
                    color: "#fff",
                    mr: 1,
                  }}
                />
                Submitting...
              </>
            ) : (
              "Submit Request"
            )}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default MyLeave;