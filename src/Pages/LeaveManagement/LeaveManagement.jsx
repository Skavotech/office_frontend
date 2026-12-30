import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  Box,
  Card,
  Typography,
  Grid,
  Button,
  Tabs,
  Tab,
  Stack,
} from "@mui/material";

// MUI ICONS ONLY
import GroupsIcon from "@mui/icons-material/Groups";
import PendingActionsIcon from "@mui/icons-material/PendingActions";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutlineOutlined";
import CancelOutlinedIcon from "@mui/icons-material/CancelOutlined";
import EventAvailableIcon from "@mui/icons-material/EventAvailable";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import GroupsOutlinedIcon from "@mui/icons-material/GroupsOutlined";

import LeaveRequestDetailsDialog from "./Models/LeaveRequestDetailsDialog";
import RejectLeaveRequestDialog from "./Models/RejectLeaveRequestDialog";
import LeaveTypeConfigDialog from "./Models/LeaveTypeConfigDialog";

import LeaveCalendar from "./LeaveCalendar";
import EmployeeLeaveHistory from "./EmployeeLeaveHistory";
import EmployeeLeaveBalance from "./EmployeeLeaveBalance";
import LeaveConfiguration from "./LeaveConfiguration";
import LeaveRequests from "./LeaveRequests";

/**import {
  getAdminLeaveRequests,
  getLeaveTypes,
  getLeaveCalendar,
  getEmployeeLeaveHistory,
  getEmployeeLeaveBalance,
  reviewLeave,
  createLeaveType,
  updateLeaveType,
  deleteLeaveType,
  clearLeaveMessages,
  clearSelectedLeaveRequest,
} from "../../store/slices/leaveSlice";**/

import {getAdminLeaveRequests,
  getLeaveTypes,
  getLeaveCalendar,
  getEmployeeLeaveHistory,
  getEmployeeLeaveBalance,
  reviewLeave,
  createLeaveType,
  updateLeaveType,
  deleteLeaveType,
  clearLeaveMessages,
  clearSelectedLeaveRequest, } from "../../redux/slices/leaveSlice";
// ======================================================
// HELPER FUNCTIONS
// ======================================================

const getStatusColor = (status) => {
  switch (String(status).toUpperCase()) {
    case "APPROVED":
      return "success";

    case "REJECTED":
      return "error";

    case "PENDING":
      return "warning";

    case "CANCELLED":
      return "default";

    default:
      return "default";
  }
};

const formatDate = (date) => {
  if (!date) return "-";

  /*
    Backend may return:
    2026-09-15
    or
    15 Sep 2026
  */

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return date;
  }

  return parsedDate.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

// ======================================================
// NORMALIZE ADMIN REQUEST
// ======================================================

const normalizeRequest = (request) => {
  if (!request) return null;

  return {
    ...request,

    id: request.id,

    employeeId:
      request.employeeId ??
      request.userId ??
      request.employee_id ??
      request.user_id,

    employee:
      request.employee ??
      request.employeeName ??
      request.employee_name ??
      request.name ??
      "Unknown Employee",

    department:
      request.department ??
      request.departmentName ??
      request.department_name ??
      "-",

    designation:
      request.designation ??
      request.employeeDesignation ??
      request.designation_name ??
      "-",

    email:
      request.email ??
      request.employeeEmail ??
      request.employee_email ??
      "",

    leaveType:
      request.leaveType ??
      request.leave_type ??
      "-",

    /*
      Keep both naming styles so the existing
      child components can use whichever one
      they already expect.
    */

    from:
      request.from ??
      request.fromDate ??
      request.from_date,

    to:
      request.to ??
      request.toDate ??
      request.to_date,

    fromDate:
      request.fromDate ??
      request.from ??
      request.from_date,

    toDate:
      request.toDate ??
      request.to ??
      request.to_date,

    days: Number(request.days || 0),

    reason: request.reason || "",

    appliedAt:
      request.appliedAt ??
      request.appliedOn ??
      request.applied_on,

    status: String(
      request.status || ""
    ).toUpperCase(),

    approvedBy:
      request.approvedBy ??
      request.reviewedBy ??
      request.reviewed_by ??
      "",

    rejectionReason:
      request.rejectionReason ??
      request.rejection_reason ??
      "",
  };
};

// ======================================================
// NORMALIZE LEAVE TYPE
// ======================================================

const normalizeLeaveType = (item) => {
  if (!item) return null;

  return {
    ...item,

    id: item.id,

    name:
      item.name ??
      item.leaveType ??
      "",

    code:
      item.code ??
      "",

    /*
      Backend:
      annualAllocation

      Existing UI:
      annualLimit
    */

    annualLimit: Number(
      item.annualLimit ??
      item.annualAllocation ??
      item.annual_allocation ??
      0
    ),

    /*
      Backend:
      isPaid

      Existing UI:
      paid
    */

    paid:
      item.paid ??
      item.isPaid ??
      item.is_paid ??
      false,

    carryForward:
      item.carryForward ??
      item.carry_forward ??
      false,

    carryForwardLimit: Number(
      item.carryForwardLimit ??
      item.carry_forward_limit ??
      0
    ),

    maxConsecutiveDays: Number(
      item.maxConsecutiveDays ??
      item.max_consecutive_days ??
      0
    ),

    minimumNoticeDays: Number(
      item.minimumNoticeDays ??
      item.minimum_notice_days ??
      0
    ),

    status:
      item.status ??
      (item.isActive === false ||
      item.is_active === 0
        ? "INACTIVE"
        : "ACTIVE"),
  };
};

// ======================================================
// MAIN COMPONENT
// ======================================================

export default function LeaveManagement() {
  const dispatch = useDispatch();

  // ======================================================
  // REDUX
  // ======================================================

  const {
    adminRequests,
    adminSummary,
    leaveTypes: reduxLeaveTypes,
    leaveCalendar,
    actionLoading,
    adminLoading,
    leaveTypesLoading,
    error,
    successMessage,
  } = useSelector((state) => state.leave);

  // ======================================================
  // LOCAL UI STATE
  // ======================================================

  const [activeTab, setActiveTab] = useState(0);

  const [search, setSearch] = useState("");

  const [departmentFilter, setDepartmentFilter] =
    useState("ALL");

  const [statusFilter, setStatusFilter] =
    useState("ALL");

  const [selectedRequest, setSelectedRequest] =
    useState(null);

  const [rejectDialog, setRejectDialog] =
    useState(false);

  const [rejectionReason, setRejectionReason] =
    useState("");

  const [configDialog, setConfigDialog] =
    useState(false);

  const [editingLeaveType, setEditingLeaveType] =
    useState(null);

  // ======================================================
  // LOAD ADMIN LEAVE DATA
  // ======================================================

  useEffect(() => {
    dispatch(
      getAdminLeaveRequests({
        year: new Date().getFullYear(),
      })
    );

    dispatch(getLeaveTypes());

    return () => {
      dispatch(clearLeaveMessages());
    };
  }, [dispatch]);

  // ======================================================
  // LOAD REQUESTS WHEN FILTERS CHANGE
  // ======================================================

  useEffect(() => {
    const timer = setTimeout(() => {
      dispatch(
        getAdminLeaveRequests({
          year: new Date().getFullYear(),
          status: statusFilter,
          department: departmentFilter,
          search,
        })
      );
    }, 300);

    return () => clearTimeout(timer);
  }, [
    dispatch,
    statusFilter,
    departmentFilter,
    search,
  ]);

  // ======================================================
  // NORMALIZED REQUESTS
  // ======================================================

  const leaveRequests = useMemo(() => {
    return (adminRequests || []).map(
      normalizeRequest
    );
  }, [adminRequests]);

  // ======================================================
  // NORMALIZED LEAVE TYPES
  // ======================================================

  const leaveTypes = useMemo(() => {
    return (reduxLeaveTypes || []).map(
      normalizeLeaveType
    );
  }, [reduxLeaveTypes]);

  // ======================================================
  // EMPLOYEES FROM REAL LEAVE DATA
  // ======================================================
  /*
    We are NOT using dummy employees.

    The employee list is derived from the real
    leave-request API response.

    When your employee API is connected to the
    EmployeeLeaveHistory / EmployeeLeaveBalance
    components, those components can use their
    own complete employee list.
  */

  const employees = useMemo(() => {
    const employeeMap = new Map();

    leaveRequests.forEach((request) => {
      const employeeId = request.employeeId;

      if (!employeeId) return;

      if (!employeeMap.has(String(employeeId))) {
        employeeMap.set(
          String(employeeId),
          {
            id: employeeId,
            employeeId,
            name: request.employee,
            department: request.department,
            designation: request.designation,
            email: request.email,
          }
        );
      }
    });

    return Array.from(
      employeeMap.values()
    );
  }, [leaveRequests]);

  // ======================================================
  // FILTER REQUESTS
  // ======================================================
  /*
    Backend already supports:
    search
    department
    status

    This local filter is kept as an additional
    safety layer for the existing UI.
  */

  const filteredRequests = useMemo(() => {
    const searchValue =
      search.trim().toLowerCase();

    return leaveRequests.filter((request) => {
      const matchesSearch =
        !searchValue ||
        String(
          request.employee || ""
        )
          .toLowerCase()
          .includes(searchValue) ||
        String(
          request.leaveType || ""
        )
          .toLowerCase()
          .includes(searchValue) ||
        String(
          request.department || ""
        )
          .toLowerCase()
          .includes(searchValue);

      const matchesDepartment =
        departmentFilter === "ALL" ||
        String(
          request.department || ""
        ) === departmentFilter;

      const matchesStatus =
        statusFilter === "ALL" ||
        String(
          request.status || ""
        ).toUpperCase() ===
          String(statusFilter).toUpperCase();

      return (
        matchesSearch &&
        matchesDepartment &&
        matchesStatus
      );
    });
  }, [
    leaveRequests,
    search,
    departmentFilter,
    statusFilter,
  ]);

  // ======================================================
  // SUMMARY
  // ======================================================

  /*
    Values come from Redux/backend.

    No dummy values are used.
  */

  const totalEmployees =
    Number(
      adminSummary?.totalEmployees || 0
    );

  const pendingRequests =
    Number(
      adminSummary?.pending || 0
    );

  const approvedRequests =
    Number(
      adminSummary?.approved || 0
    );

  const rejectedRequests =
    Number(
      adminSummary?.rejected || 0
    );

  const onLeaveToday =
    Number(
      adminSummary?.onLeaveToday || 0
    );

  const upcomingLeaves =
    Number(
      adminSummary?.upcomingLeaves || 0
    );

  // ======================================================
  // APPROVE REQUEST
  // ======================================================

  const handleApprove = async (id) => {
    if (!id || actionLoading) return;

    try {
      await dispatch(
        reviewLeave({
          id,
          action: "approve",
        })
      ).unwrap();

      setSelectedRequest(null);

      /*
        Refresh from backend so the UI always
        contains the actual database state.
      */

      await dispatch(
        getAdminLeaveRequests({
          year: new Date().getFullYear(),
          status: statusFilter,
          department: departmentFilter,
          search,
        })
      );
    } catch (error) {
      // Error is already stored in Redux.
    }
  };

  // ======================================================
  // OPEN REJECT DIALOG
  // ======================================================

  const openRejectDialog = (request) => {
    setSelectedRequest(
      normalizeRequest(request)
    );

    setRejectionReason("");

    setRejectDialog(true);
  };

  // ======================================================
  // REJECT REQUEST
  // ======================================================

  const handleReject = async () => {
    if (!selectedRequest) return;

    if (actionLoading) return;

    const reason =
      rejectionReason.trim();

    if (!reason) return;

    try {
      await dispatch(
        reviewLeave({
          id: selectedRequest.id,
          action: "reject",
          rejectionReason: reason,
        })
      ).unwrap();

      setRejectDialog(false);

      setSelectedRequest(null);

      setRejectionReason("");

      await dispatch(
        getAdminLeaveRequests({
          year: new Date().getFullYear(),
          status: statusFilter,
          department: departmentFilter,
          search,
        })
      );
    } catch (error) {
      // Error is already stored in Redux.
    }
  };

  // ======================================================
  // SAVE LEAVE TYPE
  // ======================================================

  const handleSaveLeaveType = async () => {
    if (!editingLeaveType) return;

    if (actionLoading) return;

    const payload = {
      name:
        editingLeaveType.name?.trim() ||
        "",

      /*
        Send backend field names.
      */

      code:
        editingLeaveType.code?.trim() ||
        "",

      annualLimit: Number(
        editingLeaveType.annualLimit || 0
      ),

      paid:
        Boolean(
          editingLeaveType.paid
        ),

      carryForward:
        Boolean(
          editingLeaveType.carryForward
        ),

      carryForwardLimit: Number(
        editingLeaveType.carryForwardLimit ||
          0
      ),

      maxConsecutiveDays: Number(
        editingLeaveType.maxConsecutiveDays ||
          0
      ),

      minimumNoticeDays: Number(
        editingLeaveType.minimumNoticeDays ||
          0
      ),

      status:
        editingLeaveType.status || "ACTIVE",
    };

    try {
      if (editingLeaveType.id) {
        await dispatch(
          updateLeaveType({
            id: editingLeaveType.id,
            data: payload,
          })
        ).unwrap();
      } else {
        await dispatch(
          createLeaveType(payload)
        ).unwrap();
      }

      setConfigDialog(false);

      setEditingLeaveType(null);

      /*
        Refresh actual database values.
      */

      await dispatch(
        getLeaveTypes()
      );
    } catch (error) {
      // Error is already stored in Redux.
    }
  };

  // ======================================================
  // DELETE LEAVE TYPE
  // ======================================================

  const handleDeleteLeaveType = async (
    id
  ) => {
    if (!id || actionLoading) return;

    try {
      await dispatch(
        deleteLeaveType(id)
      ).unwrap();

      await dispatch(
        getLeaveTypes()
      );
    } catch (error) {
      // Error is already stored in Redux.
    }
  };

  // ======================================================
  // OPEN EMPLOYEE HISTORY
  // ======================================================

  const handleEmployeeHistory = (
    employeeId
  ) => {
    if (!employeeId) return;

    dispatch(
      getEmployeeLeaveHistory({
        employeeId,
        year: new Date().getFullYear(),
      })
    );
  };

  // ======================================================
  // OPEN EMPLOYEE BALANCE
  // ======================================================

  const handleEmployeeBalance = (
    employeeId
  ) => {
    if (!employeeId) return;

    dispatch(
      getEmployeeLeaveBalance({
        employeeId,
        year: new Date().getFullYear(),
      })
    );
  };

  // ======================================================
  // TAB CHANGE
  // ======================================================

  const handleTabChange = (
    event,
    value
  ) => {
    setActiveTab(value);

    /*
      Load calendar only when opened.
    */

    if (value === 1) {
      dispatch(
        getLeaveCalendar({
          year: new Date().getFullYear(),
        })
      );
    }
  };

  // ======================================================
  // LEAVE TYPE DEFAULT
  // ======================================================

  const handleAddLeaveType = () => {
    setEditingLeaveType({
      name: "",
      code: "",
      annualLimit: 0,
      paid: true,
      carryForward: false,
      carryForwardLimit: 0,
      maxConsecutiveDays: 5,
      minimumNoticeDays: 0,
      status: "ACTIVE",
    });

    setConfigDialog(true);
  };

  // ======================================================
  // EDIT LEAVE TYPE
  // ======================================================

  const handleEditLeaveType = (
    item
  ) => {
    setEditingLeaveType({
      ...normalizeLeaveType(item),
    });

    setConfigDialog(true);
  };

  // ======================================================
  // RENDER
  // ======================================================

  return (
    <Box
      sx={{
        p: 0,
        minHeight: "100vh",
      }}
    >
      {/* =================================================
          HEADER
      ================================================= */}

      <Card
        sx={{
          mb: 2.5,
          p: {
            xs: 2,
            sm: 2.5,
          },
          borderRadius: 3,
          border: "1px solid #e3ebe6",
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
                justifyContent: "center",
                backgroundColor: "#e9f5ef",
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
                Leave Management
              </Typography>

              <Typography
                sx={{
                  color: "#7f8e89",
                  fontSize: 12.5,
                  mt: 0.5,
                  lineHeight: 1.5,
                }}
              >
                Manage employee leave
                requests, balances,
                calendar and leave
                policies.
              </Typography>
            </Box>
          </Stack>

          <Button
            variant="contained"
            startIcon={
              <SettingsOutlinedIcon />
            }
            onClick={() =>
              setActiveTab(4)
            }
          >
            Leave Configuration
          </Button>
        </Box>
      </Card>

      {/* =================================================
          ERROR / SUCCESS MESSAGE
      ================================================= */}

      {(error || successMessage) && (
        <Card
          sx={{
            mb: 2,
            px: 2,
            py: 1.2,
            borderRadius: 2,
            border: "1px solid",
            borderColor: error
              ? "#f1c5c5"
              : "#c9e4d4",
            backgroundColor: error
              ? "#fff8f8"
              : "#f5fbf7",
          }}
        >
          <Typography
            sx={{
              fontSize: 13,
              color: error
                ? "#c62828"
                : "#2f7e5d",
              fontWeight: 600,
            }}
          >
            {error || successMessage}
          </Typography>
        </Card>
      )}

      {/* =================================================
          SUMMARY CARDS
      ================================================= */}

      <Grid
        container
        spacing={2}
        sx={{ mb: 3 }}
      >
        <SummaryCard
          title="Pending Requests"
          value={pendingRequests}
          icon={<PendingActionsIcon />}
          color="#ed6c02"
        />

        <SummaryCard
          title="Approved"
          value={approvedRequests}
          icon={
            <CheckCircleOutlineIcon />
          }
          color="#2e7d32"
        />

        <SummaryCard
          title="Rejected"
          value={rejectedRequests}
          icon={
            <CancelOutlinedIcon />
          }
          color="#d32f2f"
        />

        <SummaryCard
          title="On Leave Today"
          value={onLeaveToday}
          icon={
            <EventAvailableIcon />
          }
          color="#7b1fa2"
        />

        <SummaryCard
          title="Upcoming Leaves"
          value={upcomingLeaves}
          icon={
            <CalendarMonthIcon />
          }
          color="#0288d1"
        />
      </Grid>

      {/* =================================================
          TABS
      ================================================= */}

      <Card
        sx={{
          background: "#fff",
          border: "1px solid #e5ebe6",
          borderRadius: 1,
          boxShadow:
            "0 8px 20px rgba(27, 52, 39, 0.04)",
          mb: 2.5,
          overflow: "hidden",
        }}
      >
        <Tabs
          value={activeTab}
          onChange={handleTabChange}
          variant="scrollable"
          scrollButtons="auto"
          sx={{
            "& .MuiTabs-indicator": {
              backgroundColor:
                "#2f7e5d",
              height: 3,
              borderRadius:
                "8px 8px 0 0",
            },

            "& .MuiTab-root": {
              color: "#607268",
              fontWeight: 600,
              minHeight: 52,
              textTransform:
                "none",
              px: 2.2,
            },

            "& .Mui-selected": {
              color:
                "#1f2f2a !important",
            },
          }}
        >
          <Tab label="Leave Requests" />

          <Tab label="Leave Calendar" />

          <Tab label="Employee History" />

          <Tab label="Leave Balance" />

          <Tab label="Configuration" />
        </Tabs>
      </Card>

      <Card>
        {/* =================================================
            TAB 1 - LEAVE REQUESTS
        ================================================= */}

        {activeTab === 0 && (
          <LeaveRequests
            requests={filteredRequests}
            search={search}
            setSearch={setSearch}
            departmentFilter={
              departmentFilter
            }
            setDepartmentFilter={
              setDepartmentFilter
            }
            statusFilter={
              statusFilter
            }
            setStatusFilter={
              setStatusFilter
            }
            onView={(request) => {
              setSelectedRequest(
                normalizeRequest(request)
              );
            }}
            onApprove={handleApprove}
            onReject={
              openRejectDialog
            }
            loading={adminLoading}
          />
        )}

        {/* =================================================
            TAB 2 - CALENDAR
        ================================================= */}

        {activeTab === 1 && (
          <LeaveCalendar
            leaves={leaveCalendar}
            requests={leaveCalendar}
          />
        )}

        {/* =================================================
            TAB 3 - EMPLOYEE HISTORY
        ================================================= */}

        {activeTab === 2 && (
          <EmployeeLeaveHistory
            employees={employees}
            requests={leaveRequests}
            onEmployeeSelect={
              handleEmployeeHistory
            }
          />
        )}

        {/* =================================================
            TAB 4 - LEAVE BALANCE
        ================================================= */}

        {activeTab === 3 && (
          <EmployeeLeaveBalance
            employees={employees}
            requests={leaveRequests}
            onEmployeeSelect={
              handleEmployeeBalance
            }
          />
        )}

        {/* =================================================
            TAB 5 - CONFIGURATION
        ================================================= */}

        {activeTab === 4 && (
          <LeaveConfiguration
            leaveTypes={leaveTypes}
            loading={
              leaveTypesLoading
            }
            onAdd={
              handleAddLeaveType
            }
            onEdit={
              handleEditLeaveType
            }
            onDelete={
              handleDeleteLeaveType
            }
          />
        )}
      </Card>

      {/* =================================================
          VIEW REQUEST DIALOG
      ================================================= */}

      <LeaveRequestDetailsDialog
        open={
          Boolean(selectedRequest) &&
          !rejectDialog
        }
        request={selectedRequest}
        onClose={() => {
          setSelectedRequest(null);

          dispatch(
            clearSelectedLeaveRequest()
          );
        }}
        onApprove={handleApprove}
        onReject={openRejectDialog}
        formatDate={formatDate}
        getStatusColor={
          getStatusColor
        }
        loading={actionLoading}
      />

      {/* =================================================
          REJECT DIALOG
      ================================================= */}

      <RejectLeaveRequestDialog
        open={rejectDialog}
        onClose={() => {
          if (actionLoading) return;

          setRejectDialog(false);
          setRejectionReason("");
        }}
        rejectionReason={
          rejectionReason
        }
        setRejectionReason={
          setRejectionReason
        }
        onReject={handleReject}
        request={selectedRequest}
        loading={actionLoading}
      />

      {/* =================================================
          LEAVE TYPE CONFIGURATION DIALOG
      ================================================= */}

      <LeaveTypeConfigDialog
        open={configDialog}
        onClose={() => {
          if (actionLoading) return;

          setConfigDialog(false);
          setEditingLeaveType(null);
        }}
        editingLeaveType={
          editingLeaveType
        }
        setEditingLeaveType={
          setEditingLeaveType
        }
        onSave={
          handleSaveLeaveType
        }
        loading={actionLoading}
      />
    </Box>
  );
}

// ======================================================
// SUMMARY CARD
// ======================================================

function SummaryCard({
  title,
  value,
  icon,
  color = "#2f7e5d",
  background,
}) {
  const iconBackground =
    background || `${color}14`;

  return (
    <Grid
      item
      xs={6}
      sm={4}
      md={2}
    >
      <Card
        elevation={0}
        sx={{
          width: "100%",
          height: 104,
          borderRadius: "14px",
          border:
            "1px solid #e5ece8",
          background:
            "linear-gradient(180deg, #ffffff 0%, #fbfdfb 100%)",
          boxShadow:
            "0 4px 16px rgba(27, 52, 39, 0.045)",
          transition:
            "transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease",

          "&:hover": {
            transform:
              "translateY(-2px)",
            borderColor:
              "#d7e3dc",
            boxShadow:
              "0 8px 22px rgba(27, 52, 39, 0.08)",
          },
        }}
      >
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="flex-start"
          sx={{
            height: "100%",
            p: 2,
          }}
        >
          {/* CONTENT - LEFT */}

          <Box>
            <Typography
              sx={{
                color: "#819088",
                fontSize: 10.5,
                fontWeight: 700,
                textTransform:
                  "uppercase",
                letterSpacing:
                  "0.5px",
              }}
            >
              {title}
            </Typography>

            <Typography
              sx={{
                color: "#263630",
                fontSize: 28,
                fontWeight: 800,
                lineHeight: 1.2,
                mt: 0.7,
              }}
            >
              {value}
            </Typography>
          </Box>

          {/* ICON - RIGHT */}

          <Box
            sx={{
              width: 42,
              height: 42,
              minWidth: 42,
              borderRadius: 2,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor:
                iconBackground,
              color: color,

              "& svg": {
                fontSize: 22,
              },
            }}
          >
            {icon}
          </Box>
        </Stack>
      </Card>
    </Grid>
  );
}