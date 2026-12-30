import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { API_URL } from "../../config/api";

/* =========================
   API
========================= */

const api = axios.create({
  baseURL: API_URL,
});

/* =========================
   AUTH CONFIG
========================= */

const getToken = () =>
  localStorage.getItem("officeflow_token");

const authConfig = () => ({
  headers: {
    Authorization: `Bearer ${getToken()}`,
  },
});

/* =========================
   HELPERS
========================= */

/*
  Backend uses:
  Pending
  Approved
  Rejected
  Cancelled

  Admin frontend may use:
  PENDING
  APPROVED
  REJECTED
  CANCELLED
*/

const normalizeStatusForApi = (status) => {
  if (!status) return undefined;

  const statusMap = {
    PENDING: "Pending",
    APPROVED: "Approved",
    REJECTED: "Rejected",
    CANCELLED: "Cancelled",
    Pending: "Pending",
    Approved: "Approved",
    Rejected: "Rejected",
    Cancelled: "Cancelled",
  };

  return statusMap[status] || status;
};

const normalizeAdminStatus = (status) => {
  if (!status) return "";

  return String(status).toUpperCase();
};

/*
  Keep employee response format unchanged.
  Admin UI can safely work with uppercase statuses.
*/

const normalizeAdminRequest = (request) => ({
  ...request,
  status: normalizeAdminStatus(request.status),
});

/* =========================
   GET MY LEAVE - EMPLOYEE
========================= */

export const getMyLeave = createAsyncThunk(
  "leave/getMyLeave",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await api.get(
        "/leaves/mine",
        {
          ...authConfig(),
          params,
        }
      );

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message ||
          "Failed to load leave data."
      );
    }
  }
);

/* =========================
   GET LEAVE TYPES
   EMPLOYEE + ADMIN
========================= */

export const getLeaveTypes = createAsyncThunk(
  "leave/getLeaveTypes",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get(
        "/leaves/types",
        authConfig()
      );

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message ||
          "Failed to load leave types."
      );
    }
  }
);

/* =========================
   APPLY LEAVE - EMPLOYEE
========================= */

export const applyLeave = createAsyncThunk(
  "leave/applyLeave",
  async (leaveData, { rejectWithValue }) => {
    try {
      const response = await api.post(
        "/leaves",
        leaveData,
        authConfig()
      );

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message ||
          "Failed to submit leave request."
      );
    }
  }
);

/* =========================
   CANCEL LEAVE - EMPLOYEE
========================= */

export const cancelLeave = createAsyncThunk(
  "leave/cancelLeave",
  async (id, { rejectWithValue }) => {
    try {
      const response = await api.patch(
        `/leaves/${id}/cancel`,
        {},
        authConfig()
      );

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message ||
          "Failed to cancel leave request."
      );
    }
  }
);

/* =========================================================
   ADMIN
   GET ALL LEAVE REQUESTS
========================================================= */

export const getAdminLeaveRequests = createAsyncThunk(
  "leave/getAdminLeaveRequests",
  async (
    {
      year,
      status,
      department,
      search,
    } = {},
    { rejectWithValue }
  ) => {
    try {
      const params = {};

      if (year) {
        params.year = year;
      }

      if (
        status &&
        status !== "ALL" &&
        status !== "All"
      ) {
        params.status =
          normalizeStatusForApi(status);
      }

      if (
        department &&
        department !== "ALL" &&
        department !== "All"
      ) {
        params.department = department;
      }

      if (search?.trim()) {
        params.search = search.trim();
      }

      const response = await api.get(
        "/leaves",
        {
          ...authConfig(),
          params,
        }
      );

      const data = response.data;

      const requests =
        data?.requests ||
        data?.leaves ||
        data?.data ||
        [];

      return {
        ...data,
        requests: requests.map(
          normalizeAdminRequest
        ),
      };
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message ||
          "Failed to load leave requests."
      );
    }
  }
);

/* =========================================================
   ADMIN
   GET SINGLE LEAVE REQUEST
========================================================= */

export const getLeaveRequestById =
  createAsyncThunk(
    "leave/getLeaveRequestById",
    async (id, { rejectWithValue }) => {
      try {
        const response = await api.get(
          `/leaves/${id}`,
          authConfig()
        );

        return {
          ...response.data,
          request: response.data?.request
            ? normalizeAdminRequest(
                response.data.request
              )
            : null,
        };
      } catch (error) {
        return rejectWithValue(
          error.response?.data?.message ||
            "Failed to load leave request."
        );
      }
    }
  );

/* =========================================================
   ADMIN
   APPROVE / REJECT LEAVE
========================================================= */

export const reviewLeave = createAsyncThunk(
  "leave/reviewLeave",
  async (
    {
      id,
      action,
      rejectionReason = "",
    },
    { rejectWithValue }
  ) => {
    try {
      const reviewAction =
        String(action).toLowerCase();

      if (
        !["approve", "reject"].includes(
          reviewAction
        )
      ) {
        return rejectWithValue(
          "Invalid review action."
        );
      }

      const payload = {
        action: reviewAction,
      };

      if (reviewAction === "reject") {
        payload.rejectionReason =
          rejectionReason?.trim() || "";
      }

      const response = await api.patch(
        `/leaves/${id}/review`,
        payload,
        authConfig()
      );

      return {
        ...response.data,
        id,
        action: reviewAction,
      };
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message ||
          "Failed to review leave request."
      );
    }
  }
);

/* =========================================================
   ADMIN
   APPROVE LEAVE SHORTCUT
========================================================= */

export const approveLeave = createAsyncThunk(
  "leave/approveLeave",
  async (id, { dispatch, rejectWithValue }) => {
    try {
      const result = await dispatch(
        reviewLeave({
          id,
          action: "approve",
        })
      ).unwrap();

      return result;
    } catch (error) {
      return rejectWithValue(
        error ||
          "Failed to approve leave request."
      );
    }
  }
);

/* =========================================================
   ADMIN
   REJECT LEAVE SHORTCUT
========================================================= */

export const rejectLeave = createAsyncThunk(
  "leave/rejectLeave",
  async (
    {
      id,
      rejectionReason = "",
    },
    { dispatch, rejectWithValue }
  ) => {
    try {
      const result = await dispatch(
        reviewLeave({
          id,
          action: "reject",
          rejectionReason,
        })
      ).unwrap();

      return result;
    } catch (error) {
      return rejectWithValue(
        error ||
          "Failed to reject leave request."
      );
    }
  }
);

/* =========================================================
   ADMIN
   LEAVE CALENDAR
========================================================= */

export const getLeaveCalendar =
  createAsyncThunk(
    "leave/getLeaveCalendar",
    async (
      {
        year,
        month,
        department,
      } = {},
      { rejectWithValue }
    ) => {
      try {
        const params = {};

        if (year) {
          params.year = year;
        }

        if (month !== undefined && month !== null) {
          params.month = month;
        }

        if (
          department &&
          department !== "ALL" &&
          department !== "All"
        ) {
          params.department = department;
        }

        const response = await api.get(
          "/leaves/calendar",
          {
            ...authConfig(),
            params,
          }
        );

        return response.data;
      } catch (error) {
        return rejectWithValue(
          error.response?.data?.message ||
            "Failed to load leave calendar."
        );
      }
    }
  );

/* =========================================================
   ADMIN
   EMPLOYEE LEAVE HISTORY
========================================================= */

export const getEmployeeLeaveHistory =
  createAsyncThunk(
    "leave/getEmployeeLeaveHistory",
    async (
      request = {},
      { rejectWithValue }
    ) => {
      try {
        const employeeId =
          request && typeof request === "object"
            ? request.employeeId
            : request;
        const year =
          request && typeof request === "object"
            ? request.year
            : undefined;

        if (!employeeId) {
          return rejectWithValue(
            "Employee ID is required."
          );
        }

        const params = {};

        if (year) {
          params.year = year;
        }

        const response = await api.get(
          `/leaves/history/${employeeId}`,
          {
            ...authConfig(),
            params,
          }
        );

        return response.data;
      } catch (error) {
        return rejectWithValue(
          error.response?.data?.message ||
            "Failed to load employee leave history."
        );
      }
    }
  );

/* =========================================================
   ADMIN
   EMPLOYEE LEAVE BALANCE
========================================================= */

export const getEmployeeLeaveBalance =
  createAsyncThunk(
    "leave/getEmployeeLeaveBalance",
    async (
      request = {},
      { rejectWithValue }
    ) => {
      try {
        const employeeId =
          request && typeof request === "object"
            ? request.employeeId
            : request;
        const year =
          request && typeof request === "object"
            ? request.year
            : undefined;

        if (!employeeId) {
          return rejectWithValue(
            "Employee ID is required."
          );
        }

        const params = {};

        if (year) {
          params.year = year;
        }

        const response = await api.get(
          `/leaves/balance/${employeeId}`,
          {
            ...authConfig(),
            params,
          }
        );

        return response.data;
      } catch (error) {
        return rejectWithValue(
          error.response?.data?.message ||
            "Failed to load employee leave balance."
        );
      }
    }
  );

/* =========================================================
   ADMIN
   CREATE LEAVE TYPE
========================================================= */

export const createLeaveType =
  createAsyncThunk(
    "leave/createLeaveType",
    async (
      leaveTypeData,
      { rejectWithValue }
    ) => {
      try {
        const response = await api.post(
          "/leaves/types",
          leaveTypeData,
          authConfig()
        );

        return response.data;
      } catch (error) {
        return rejectWithValue(
          error.response?.data?.message ||
            "Failed to create leave type."
        );
      }
    }
  );

/* =========================================================
   ADMIN
   UPDATE LEAVE TYPE
========================================================= */

export const updateLeaveType =
  createAsyncThunk(
    "leave/updateLeaveType",
    async (
      {
        id,
        data,
      },
      { rejectWithValue }
    ) => {
      try {
        if (!id) {
          return rejectWithValue(
            "Leave type ID is required."
          );
        }

        const response = await api.put(
          `/leaves/types/${id}`,
          data,
          authConfig()
        );

        return response.data;
      } catch (error) {
        return rejectWithValue(
          error.response?.data?.message ||
            "Failed to update leave type."
        );
      }
    }
  );

/* =========================================================
   ADMIN
   DELETE LEAVE TYPE
========================================================= */

export const deleteLeaveType =
  createAsyncThunk(
    "leave/deleteLeaveType",
    async (
      id,
      { rejectWithValue }
    ) => {
      try {
        if (!id) {
          return rejectWithValue(
            "Leave type ID is required."
          );
        }

        const response = await api.delete(
          `/leaves/types/${id}`,
          authConfig()
        );

        return {
          ...response.data,
          id,
        };
      } catch (error) {
        return rejectWithValue(
          error.response?.data?.message ||
            "Failed to delete leave type."
        );
      }
    }
  );

/* =========================
   INITIAL STATE
========================= */

const initialState = {
  /* =========================
     EMPLOYEE
  ========================= */

  requests: [],

  summary: {
    total: 0,
    used: 0,
    remaining: 0,
    pending: 0,
  },

  balances: [],

  leaveTypes: [],

  /* =========================
     ADMIN
  ========================= */

  adminRequests: [],

  adminSummary: {
    total: 0,
    pending: 0,
    approved: 0,
    rejected: 0,
    cancelled: 0,
    onLeaveToday: 0,
    upcomingLeaves: 0,
    totalEmployees: 0,
  },

  selectedRequest: null,

  leaveCalendar: [],

  employeeLeaveHistory: [],

  employeeLeaveBalance: [],

  /* =========================
     LOADING
  ========================= */

  loading: false,

  adminLoading: false,

  detailsLoading: false,

  calendarLoading: false,

  employeeHistoryLoading: false,

  employeeBalanceLoading: false,

  employeeHistoryRequestId: null,

  employeeBalanceRequestId: null,

  leaveTypesLoading: false,

  actionLoading: false,

  /* =========================
     MESSAGES
  ========================= */

  error: null,

  successMessage: "",
};

/* =========================
   SLICE
========================= */

const leaveSlice = createSlice({
  name: "leave",

  initialState,

  reducers: {
    /* =========================
       CLEAR MESSAGES
    ========================= */

    clearLeaveMessages: (state) => {
      state.error = null;
      state.successMessage = "";
    },

    /* =========================
       CLEAR SELECTED REQUEST
    ========================= */

    clearSelectedLeaveRequest: (state) => {
      state.selectedRequest = null;
    },

    /* =========================
       CLEAR ADMIN DATA
    ========================= */

    clearAdminLeaveState: (state) => {
      state.adminRequests = [];

      state.adminSummary = {
        total: 0,
        pending: 0,
        approved: 0,
        rejected: 0,
        cancelled: 0,
        onLeaveToday: 0,
        upcomingLeaves: 0,
        totalEmployees: 0,
      };

      state.selectedRequest = null;

      state.leaveCalendar = [];

      state.employeeLeaveHistory = [];

      state.employeeLeaveBalance = [];

      state.employeeHistoryRequestId = null;

      state.employeeBalanceRequestId = null;
    },

    /* =========================
       CLEAR COMPLETE STATE
    ========================= */

    clearLeaveState: () => {
      return initialState;
    },
  },

  extraReducers: (builder) => {
    builder

      /* =====================================================
         GET MY LEAVE - EMPLOYEE
      ===================================================== */

      .addCase(
        getMyLeave.pending,
        (state) => {
          state.loading = true;
          state.error = null;
        }
      )

      .addCase(
        getMyLeave.fulfilled,
        (state, action) => {
          state.loading = false;

          state.requests =
            action.payload?.requests ||
            [];

          state.summary =
            action.payload?.summary ||
            {
              total: 0,
              used: 0,
              remaining: 0,
              pending: 0,
            };

          state.balances =
            action.payload?.balances ||
            [];

          /*
            If backend later sends leaveTypes
            through /mine, this will use them.
          */

          if (
            Array.isArray(
              action.payload?.leaveTypes
            )
          ) {
            state.leaveTypes =
              action.payload.leaveTypes;
          }

          state.error = null;
        }
      )

      .addCase(
        getMyLeave.rejected,
        (state, action) => {
          state.loading = false;

          state.error =
            action.payload ||
            "Failed to load leave data.";
        }
      )

      /* =====================================================
         GET LEAVE TYPES
      ===================================================== */

      .addCase(
        getLeaveTypes.pending,
        (state) => {
          state.leaveTypesLoading = true;
          state.error = null;
        }
      )

      .addCase(
        getLeaveTypes.fulfilled,
        (state, action) => {
          state.leaveTypesLoading = false;

          state.leaveTypes =
            action.payload?.leaveTypes ||
            action.payload?.data ||
            [];

          state.error = null;
        }
      )

      .addCase(
        getLeaveTypes.rejected,
        (state, action) => {
          state.leaveTypesLoading = false;

          state.error =
            action.payload ||
            "Failed to load leave types.";
        }
      )

      /* =====================================================
         APPLY LEAVE - EMPLOYEE
      ===================================================== */

      .addCase(
        applyLeave.pending,
        (state) => {
          state.actionLoading = true;
          state.error = null;
          state.successMessage = "";
        }
      )

      .addCase(
        applyLeave.fulfilled,
        (state, action) => {
          state.actionLoading = false;

          state.successMessage =
            action.payload?.message ||
            "Leave request submitted successfully.";

          state.error = null;
        }
      )

      .addCase(
        applyLeave.rejected,
        (state, action) => {
          state.actionLoading = false;

          state.error =
            action.payload ||
            "Failed to submit leave request.";

          state.successMessage = "";
        }
      )

      /* =====================================================
         CANCEL LEAVE - EMPLOYEE
      ===================================================== */

      .addCase(
        cancelLeave.pending,
        (state) => {
          state.actionLoading = true;
          state.error = null;
          state.successMessage = "";
        }
      )

      .addCase(
        cancelLeave.fulfilled,
        (state, action) => {
          state.actionLoading = false;

          state.successMessage =
            action.payload?.message ||
            "Leave request cancelled successfully.";

          state.error = null;

          /*
            Update employee request immediately
            without waiting for another API call.
          */

          const requestId =
            action.meta.arg;

          const request =
            state.requests.find(
              (item) =>
                String(item.id) ===
                String(requestId)
            );

          if (request) {
            request.status = "Cancelled";
          }

          state.summary.pending =
            state.requests.filter(
              (item) =>
                item.status === "Pending"
            ).length;
        }
      )

      .addCase(
        cancelLeave.rejected,
        (state, action) => {
          state.actionLoading = false;

          state.error =
            action.payload ||
            "Failed to cancel leave request.";

          state.successMessage = "";
        }
      )

      /* =====================================================
         ADMIN - GET ALL REQUESTS
      ===================================================== */

      .addCase(
        getAdminLeaveRequests.pending,
        (state) => {
          state.adminLoading = true;
          state.error = null;
        }
      )

      .addCase(
        getAdminLeaveRequests.fulfilled,
        (state, action) => {
          state.adminLoading = false;

          const requests =
            action.payload?.requests ||
            [];

          state.adminRequests =
            requests.map(
              normalizeAdminRequest
            );

          /*
            Use backend summary if it exists.
            Otherwise calculate the request
            counts from the returned requests.
          */

          const backendSummary =
            action.payload?.summary ||
            action.payload?.adminSummary ||
            {};

          const pending =
            state.adminRequests.filter(
              (item) =>
                item.status === "PENDING"
            ).length;

          const approved =
            state.adminRequests.filter(
              (item) =>
                item.status === "APPROVED"
            ).length;

          const rejected =
            state.adminRequests.filter(
              (item) =>
                item.status === "REJECTED"
            ).length;

          const cancelled =
            state.adminRequests.filter(
              (item) =>
                item.status === "CANCELLED"
            ).length;

          state.adminSummary = {
            total:
              backendSummary.total ??
              action.payload?.total ??
              state.adminRequests.length,

            pending:
              backendSummary.pending ??
              pending,

            approved:
              backendSummary.approved ??
              approved,

            rejected:
              backendSummary.rejected ??
              rejected,

            cancelled:
              backendSummary.cancelled ??
              cancelled,

            /*
              These will be populated automatically
              if the backend summary endpoint returns them.
            */

            onLeaveToday:
              backendSummary.onLeaveToday ??
              0,

            upcomingLeaves:
              backendSummary.upcomingLeaves ??
              0,

            totalEmployees:
              backendSummary.totalEmployees ??
              0,
          };

          state.error = null;
        }
      )

      .addCase(
        getAdminLeaveRequests.rejected,
        (state, action) => {
          state.adminLoading = false;

          state.error =
            action.payload ||
            "Failed to load leave requests.";
        }
      )

      /* =====================================================
         ADMIN - GET SINGLE REQUEST
      ===================================================== */

      .addCase(
        getLeaveRequestById.pending,
        (state) => {
          state.detailsLoading = true;
          state.error = null;
        }
      )

      .addCase(
        getLeaveRequestById.fulfilled,
        (state, action) => {
          state.detailsLoading = false;

          state.selectedRequest =
            action.payload?.request
              ? normalizeAdminRequest(
                  action.payload.request
                )
              : action.payload?.data
                ? normalizeAdminRequest(
                    action.payload.data
                  )
                : null;

          state.error = null;
        }
      )

      .addCase(
        getLeaveRequestById.rejected,
        (state, action) => {
          state.detailsLoading = false;

          state.error =
            action.payload ||
            "Failed to load leave request.";

          state.selectedRequest = null;
        }
      )

      /* =====================================================
         ADMIN - REVIEW LEAVE
      ===================================================== */

      .addCase(
        reviewLeave.pending,
        (state) => {
          state.actionLoading = true;
          state.error = null;
          state.successMessage = "";
        }
      )

      .addCase(
        reviewLeave.fulfilled,
        (state, action) => {
          state.actionLoading = false;

          state.successMessage =
            action.payload?.message ||
            (
              action.payload?.action ===
              "approve"
                ? "Leave request approved successfully."
                : "Leave request rejected successfully."
            );

          state.error = null;

          const requestId =
            action.payload?.id ??
            action.meta.arg?.id;

          const actionType =
            action.payload?.action ??
            action.meta.arg?.action;

          const request =
            state.adminRequests.find(
              (item) =>
                String(item.id) ===
                String(requestId)
            );

          if (request) {
            request.status =
              actionType === "approve"
                ? "APPROVED"
                : "REJECTED";

            if (
              actionType === "reject"
            ) {
              request.rejectionReason =
                action.meta.arg
                  ?.rejectionReason ||
                "";
            }
          }

          /*
            Update selected request if it is
            currently open in a details dialog.
          */

          if (
            state.selectedRequest &&
            String(
              state.selectedRequest.id
            ) === String(requestId)
          ) {
            state.selectedRequest.status =
              actionType === "approve"
                ? "APPROVED"
                : "REJECTED";

            if (
              actionType === "reject"
            ) {
              state.selectedRequest.rejectionReason =
                action.meta.arg
                  ?.rejectionReason ||
                "";
            }
          }

          /*
            Update admin counters.
          */

          if (
            actionType === "approve"
          ) {
            state.adminSummary.pending =
              Math.max(
                0,
                state.adminSummary.pending - 1
              );

            state.adminSummary.approved += 1;
          }

          if (
            actionType === "reject"
          ) {
            state.adminSummary.pending =
              Math.max(
                0,
                state.adminSummary.pending - 1
              );

            state.adminSummary.rejected += 1;
          }
        }
      )

      .addCase(
        reviewLeave.rejected,
        (state, action) => {
          state.actionLoading = false;

          state.error =
            action.payload ||
            "Failed to review leave request.";

          state.successMessage = "";
        }
      )

      /* =====================================================
         ADMIN - APPROVE LEAVE
      ===================================================== */

      .addCase(
        approveLeave.pending,
        (state) => {
          state.actionLoading = true;
          state.error = null;
        }
      )

      .addCase(
        approveLeave.fulfilled,
        (state) => {
          state.actionLoading = false;
          state.error = null;
        }
      )

      .addCase(
        approveLeave.rejected,
        (state, action) => {
          state.actionLoading = false;

          state.error =
            action.payload ||
            "Failed to approve leave request.";
        }
      )

      /* =====================================================
         ADMIN - REJECT LEAVE
      ===================================================== */

      .addCase(
        rejectLeave.pending,
        (state) => {
          state.actionLoading = true;
          state.error = null;
        }
      )

      .addCase(
        rejectLeave.fulfilled,
        (state) => {
          state.actionLoading = false;
          state.error = null;
        }
      )

      .addCase(
        rejectLeave.rejected,
        (state, action) => {
          state.actionLoading = false;

          state.error =
            action.payload ||
            "Failed to reject leave request.";
        }
      )

      /* =====================================================
         ADMIN - CALENDAR
      ===================================================== */

      .addCase(
        getLeaveCalendar.pending,
        (state) => {
          state.calendarLoading = true;
          state.error = null;
        }
      )

      .addCase(
        getLeaveCalendar.fulfilled,
        (state, action) => {
          state.calendarLoading = false;

          state.leaveCalendar =
            action.payload?.leaves ||
            action.payload?.calendar ||
            action.payload?.data ||
            [];

          state.error = null;
        }
      )

      .addCase(
        getLeaveCalendar.rejected,
        (state, action) => {
          state.calendarLoading = false;

          state.error =
            action.payload ||
            "Failed to load leave calendar.";
        }
      )

      /* =====================================================
         ADMIN - EMPLOYEE HISTORY
      ===================================================== */

      .addCase(
        getEmployeeLeaveHistory.pending,
        (state, action) => {
          state.employeeHistoryLoading =
            true;

          state.employeeHistoryRequestId =
            action.meta.requestId;

          state.employeeLeaveHistory = [];

          state.error = null;
        }
      )

      .addCase(
        getEmployeeLeaveHistory.fulfilled,
        (state, action) => {
          if (
            state.employeeHistoryRequestId !==
            action.meta.requestId
          ) {
            return;
          }

          state.employeeHistoryLoading =
            false;

          state.employeeHistoryRequestId = null;

          state.employeeLeaveHistory =
            action.payload?.requests ||
            action.payload?.history ||
            action.payload?.data ||
            [];

          state.error = null;
        }
      )

      .addCase(
        getEmployeeLeaveHistory.rejected,
        (state, action) => {
          if (
            state.employeeHistoryRequestId !==
            action.meta.requestId
          ) {
            return;
          }

          state.employeeHistoryLoading =
            false;

          state.employeeHistoryRequestId = null;

          state.error =
            action.payload ||
            "Failed to load employee leave history.";
        }
      )

      /* =====================================================
         ADMIN - EMPLOYEE BALANCE
      ===================================================== */

      .addCase(
        getEmployeeLeaveBalance.pending,
        (state, action) => {
          state.employeeBalanceLoading =
            true;

          state.employeeBalanceRequestId =
            action.meta.requestId;

          state.employeeLeaveBalance = [];

          state.error = null;
        }
      )

      .addCase(
        getEmployeeLeaveBalance.fulfilled,
        (state, action) => {
          if (
            state.employeeBalanceRequestId !==
            action.meta.requestId
          ) {
            return;
          }

          state.employeeBalanceLoading =
            false;

          state.employeeBalanceRequestId = null;

          state.employeeLeaveBalance =
            action.payload?.balances ||
            action.payload?.data ||
            [];

          state.error = null;
        }
      )

      .addCase(
        getEmployeeLeaveBalance.rejected,
        (state, action) => {
          if (
            state.employeeBalanceRequestId !==
            action.meta.requestId
          ) {
            return;
          }

          state.employeeBalanceLoading =
            false;

          state.employeeBalanceRequestId = null;

          state.error =
            action.payload ||
            "Failed to load employee leave balance.";
        }
      )

      /* =====================================================
         ADMIN - CREATE LEAVE TYPE
      ===================================================== */

      .addCase(
        createLeaveType.pending,
        (state) => {
          state.actionLoading = true;
          state.error = null;
          state.successMessage = "";
        }
      )

      .addCase(
        createLeaveType.fulfilled,
        (state, action) => {
          state.actionLoading = false;

          state.successMessage =
            action.payload?.message ||
            "Leave type created successfully.";

          const leaveType =
            action.payload?.leaveType;

          if (leaveType) {
            state.leaveTypes.push(
              leaveType
            );
          }

          state.error = null;
        }
      )

      .addCase(
        createLeaveType.rejected,
        (state, action) => {
          state.actionLoading = false;

          state.error =
            action.payload ||
            "Failed to create leave type.";

          state.successMessage = "";
        }
      )

      /* =====================================================
         ADMIN - UPDATE LEAVE TYPE
      ===================================================== */

      .addCase(
        updateLeaveType.pending,
        (state) => {
          state.actionLoading = true;
          state.error = null;
          state.successMessage = "";
        }
      )

      .addCase(
        updateLeaveType.fulfilled,
        (state, action) => {
          state.actionLoading = false;

          state.successMessage =
            action.payload?.message ||
            "Leave type updated successfully.";

          const updatedLeaveType =
            action.payload?.leaveType;

          if (updatedLeaveType) {
            const index =
              state.leaveTypes.findIndex(
                (item) =>
                  String(item.id) ===
                  String(
                    updatedLeaveType.id
                  )
              );

            if (index !== -1) {
              state.leaveTypes[index] =
                updatedLeaveType;
            }
          }

          state.error = null;
        }
      )

      .addCase(
        updateLeaveType.rejected,
        (state, action) => {
          state.actionLoading = false;

          state.error =
            action.payload ||
            "Failed to update leave type.";

          state.successMessage = "";
        }
      )

      /* =====================================================
         ADMIN - DELETE LEAVE TYPE
      ===================================================== */

      .addCase(
        deleteLeaveType.pending,
        (state) => {
          state.actionLoading = true;
          state.error = null;
          state.successMessage = "";
        }
      )

      .addCase(
        deleteLeaveType.fulfilled,
        (state, action) => {
          state.actionLoading = false;

          state.successMessage =
            action.payload?.message ||
            "Leave type deleted successfully.";

          const deletedId =
            action.payload?.id ??
            action.meta.arg;

          state.leaveTypes =
            state.leaveTypes.filter(
              (item) =>
                String(item.id) !==
                String(deletedId)
            );

          state.error = null;
        }
      )

      .addCase(
        deleteLeaveType.rejected,
        (state, action) => {
          state.actionLoading = false;

          state.error =
            action.payload ||
            "Failed to delete leave type.";

          state.successMessage = "";
        }
      );
  },
});

/* =========================
   ACTIONS
========================= */

export const {
  clearLeaveMessages,
  clearSelectedLeaveRequest,
  clearAdminLeaveState,
  clearLeaveState,
} = leaveSlice.actions;

/* =========================
   SELECTORS
========================= */

export const selectEmployeeLeaveRequests = (
  state
) => state.leave.requests;

export const selectEmployeeLeaveSummary = (
  state
) => state.leave.summary;

export const selectEmployeeLeaveBalances = (
  state
) => state.leave.balances;

export const selectLeaveTypes = (state) =>
  state.leave.leaveTypes;

export const selectAdminLeaveRequests = (
  state
) => state.leave.adminRequests;

export const selectAdminLeaveSummary = (
  state
) => state.leave.adminSummary;

export const selectSelectedLeaveRequest = (
  state
) => state.leave.selectedRequest;

export const selectLeaveCalendar = (state) =>
  state.leave.leaveCalendar;

export const selectEmployeeLeaveHistory = (
  state
) => state.leave.employeeLeaveHistory;

export const selectEmployeeLeaveBalance = (
  state
) => state.leave.employeeLeaveBalance;

/* =========================
   REDUCER
========================= */

export default leaveSlice.reducer;