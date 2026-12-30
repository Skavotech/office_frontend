import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { API_URL } from "../../config/api.js";

/* =========================================================
   AUTH CONFIG
========================================================= */

const authConfig = () => {
  const token = localStorage.getItem("officeflow_token");

  return {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  };
};

/* =========================================================
   HELPER
========================================================= */

const getErrorMessage = (error, fallback = "Something went wrong") => {
  return (
    error?.response?.data?.message ||
    error?.response?.data?.error ||
    error?.message ||
    fallback
  );
};

/* =========================================================
   EMPLOYEE ATTENDANCE
========================================================= */

/**
 * Get logged-in employee attendance for a month
 *
 * GET /api/attendance/mine?month=YYYY-MM
 */
export const getMyAttendance = createAsyncThunk(
  "attendance/getMyAttendance",
  async (month, { rejectWithValue }) => {
    try {
      const response = await axios.get(
        `${API_URL}/attendance/mine`,
        {
          ...authConfig(),
          params: month ? { month } : {},
        }
      );

      return response.data;
    } catch (error) {
      return rejectWithValue(
        getErrorMessage(error, "Failed to fetch attendance")
      );
    }
  }
);

/**
 * Check in
 *
 * POST /api/attendance/check-in
 */
export const checkIn = createAsyncThunk(
  "attendance/checkIn",
  async (payload = {}, { rejectWithValue }) => {
    try {
      const response = await axios.post(
        `${API_URL}/attendance/check-in`,
        payload,
        authConfig()
      );

      return response.data;
    } catch (error) {
      return rejectWithValue(
        getErrorMessage(error, "Failed to check in")
      );
    }
  }
);

/**
 * Check out
 *
 * POST /api/attendance/check-out
 */
export const checkOut = createAsyncThunk(
  "attendance/checkOut",
  async (payload = {}, { rejectWithValue }) => {
    try {
      const response = await axios.post(
        `${API_URL}/attendance/check-out`,
        payload,
        authConfig()
      );

      return response.data;
    } catch (error) {
      return rejectWithValue(
        getErrorMessage(error, "Failed to check out")
      );
    }
  }
);

/**
 * Start break
 *
 * POST /api/attendance/break/start
 */
export const startBreak = createAsyncThunk(
  "attendance/startBreak",
  async (payload = {}, { rejectWithValue }) => {
    try {
      const response = await axios.post(
        `${API_URL}/attendance/break/start`,
        payload,
        authConfig()
      );

      return response.data;
    } catch (error) {
      return rejectWithValue(
        getErrorMessage(error, "Failed to start break")
      );
    }
  }
);

/**
 * End break
 *
 * POST /api/attendance/break/end
 */
export const endBreak = createAsyncThunk(
  "attendance/endBreak",
  async (payload = {}, { rejectWithValue }) => {
    try {
      const response = await axios.post(
        `${API_URL}/attendance/break/end`,
        payload,
        authConfig()
      );

      return response.data;
    } catch (error) {
      return rejectWithValue(
        getErrorMessage(error, "Failed to end break")
      );
    }
  }
);

/**
 * Mark work from home
 *
 * POST /api/attendance/work-from-home
 */
export const markWorkFromHome = createAsyncThunk(
  "attendance/markWorkFromHome",
  async (payload = {}, { rejectWithValue }) => {
    try {
      const response = await axios.post(
        `${API_URL}/attendance/work-from-home`,
        payload,
        authConfig()
      );

      return response.data;
    } catch (error) {
      return rejectWithValue(
        getErrorMessage(error, "Failed to mark work from home")
      );
    }
  }
);

/**
 * Employee creates attendance correction request
 *
 * POST /api/attendance/corrections
 */
export const createCorrectionRequest = createAsyncThunk(
  "attendance/createCorrectionRequest",
  async (payload, { rejectWithValue }) => {
    try {
      const response = await axios.post(
        `${API_URL}/attendance/corrections`,
        payload,
        authConfig()
      );

      return response.data;
    } catch (error) {
      return rejectWithValue(
        getErrorMessage(
          error,
          "Failed to create correction request"
        )
      );
    }
  }
);

/* =========================================================
   ADMIN / HR ATTENDANCE
========================================================= */

/**
 * Get today's attendance
 *
 * GET /api/attendance/today?date=YYYY-MM-DD
 */
export const getTodayAttendance = createAsyncThunk(
  "attendance/getTodayAttendance",
  async (date, { rejectWithValue }) => {
    try {
      const response = await axios.get(
        `${API_URL}/attendance/today`,
        {
          ...authConfig(),
          params: date ? { date } : {},
        }
      );

      return response.data;
    } catch (error) {
      return rejectWithValue(
        getErrorMessage(
          error,
          "Failed to fetch today's attendance"
        )
      );
    }
  }
);

export const getCompanyWorkCalendar = createAsyncThunk(
  "attendance/getCompanyWorkCalendar",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(
        `${API_URL}/attendance/work-calendar`,
        authConfig()
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(
        getErrorMessage(error, "Failed to load company work calendar")
      );
    }
  }
);

export const updateCompanyWorkCalendar = createAsyncThunk(
  "attendance/updateCompanyWorkCalendar",
  async ({ saturdayOff }, { rejectWithValue }) => {
    try {
      const response = await axios.put(
        `${API_URL}/attendance/work-calendar`,
        { saturdayOff },
        authConfig()
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(
        getErrorMessage(error, "Failed to update company work calendar")
      );
    }
  }
);

/**
 * Get attendance records
 *
 * GET /api/attendance/records
 *
 * params example:
 * {
 *   month: "2026-09",
 *   userId: 10,
 *   status: "Present",
 *   fromDate: "2026-09-01",
 *   toDate: "2026-09-30"
 * }
 */
export const getAttendanceRecords = createAsyncThunk(
  "attendance/getAttendanceRecords",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await axios.get(
        `${API_URL}/attendance/records`,
        {
          ...authConfig(),
          params,
        }
      );

      return response.data;
    } catch (error) {
      return rejectWithValue(
        getErrorMessage(
          error,
          "Failed to fetch attendance records"
        )
      );
    }
  }
);

/**
 * Update an employee's attendance record
 *
 * PUT /api/attendance/records/:userId/:date
 */
export const updateAttendanceRecord = createAsyncThunk(
  "attendance/updateAttendanceRecord",
  async ({ userId, date, payload }, { rejectWithValue }) => {
    try {
      const response = await axios.put(
        `${API_URL}/attendance/records/${userId}/${date}`,
        payload,
        authConfig()
      );

      return response.data;
    } catch (error) {
      return rejectWithValue(
        getErrorMessage(error, "Failed to update attendance")
      );
    }
  }
);

/**
 * Get correction requests
 *
 * GET /api/attendance/corrections
 */
export const getCorrectionRequests = createAsyncThunk(
  "attendance/getCorrectionRequests",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await axios.get(
        `${API_URL}/attendance/corrections`,
        {
          ...authConfig(),
          params,
        }
      );

      return response.data;
    } catch (error) {
      return rejectWithValue(
        getErrorMessage(
          error,
          "Failed to fetch correction requests"
        )
      );
    }
  }
);

/**
 * Get single attendance correction
 *
 * GET /api/attendance/corrections/:id
 */
export const getCorrectionById = createAsyncThunk(
  "attendance/getCorrectionById",
  async (id, { rejectWithValue }) => {
    try {
      const response = await axios.get(
        `${API_URL}/attendance/corrections/${id}`,
        authConfig()
      );

      return response.data;
    } catch (error) {
      return rejectWithValue(
        getErrorMessage(
          error,
          "Failed to fetch correction request"
        )
      );
    }
  }
);

/**
 * Update correction request
 *
 * PUT /api/attendance/corrections/:id
 *
 * NOTE:
 * Keep this only if your backend route uses PUT.
 */
export const updateCorrection = createAsyncThunk(
  "attendance/updateCorrection",
  async ({ id, payload }, { rejectWithValue }) => {
    try {
      const response = await axios.put(
        `${API_URL}/attendance/corrections/${id}`,
        payload,
        authConfig()
      );

      return response.data;
    } catch (error) {
      return rejectWithValue(
        getErrorMessage(
          error,
          "Failed to update correction request"
        )
      );
    }
  }
);

/**
 * Approve correction request
 *
 * PATCH /api/attendance/corrections/:id/approve
 *
 * NOTE:
 * Keep this only if your backend route uses this URL.
 */
export const approveCorrection = createAsyncThunk(
  "attendance/approveCorrection",
  async (id, { rejectWithValue }) => {
    try {
      const response = await axios.patch(
        `${API_URL}/attendance/corrections/${id}/approve`,
        {},
        authConfig()
      );

      return response.data;
    } catch (error) {
      return rejectWithValue(
        getErrorMessage(
          error,
          "Failed to approve correction request"
        )
      );
    }
  }
);

/**
 * Reject correction request
 *
 * PATCH /api/attendance/corrections/:id/reject
 *
 * payload:
 * {
 *   reason: "Reason for rejection"
 * }
 *
 * NOTE:
 * Keep this only if your backend route uses this URL.
 */
export const rejectCorrection = createAsyncThunk(
  "attendance/rejectCorrection",
  async ({ id, reason }, { rejectWithValue }) => {
    try {
      const response = await axios.patch(
        `${API_URL}/attendance/corrections/${id}/reject`,
        {
          reason,
        },
        authConfig()
      );

      return response.data;
    } catch (error) {
      return rejectWithValue(
        getErrorMessage(
          error,
          "Failed to reject correction request"
        )
      );
    }
  }
);

/**
 * Get attendance records for one employee and date
 *
 * GET /api/attendance/records/:userId/:date
 */
export const getEmployeeAttendanceByDate = createAsyncThunk(
  "attendance/getEmployeeAttendanceByDate",
  async ({ userId, date }, { rejectWithValue }) => {
    try {
      const response = await axios.get(
        `${API_URL}/attendance/records/${userId}/${date}`,
        authConfig()
      );

      return response.data;
    } catch (error) {
      return rejectWithValue(
        getErrorMessage(
          error,
          "Failed to fetch employee attendance"
        )
      );
    }
  }
);

/* =========================================================
   INITIAL STATE
========================================================= */

const initialState = {
  // Employee
  records: [],

  // Admin / HR
  todayRecords: [],
  attendanceRecords: [],
  correctionRequests: [],
  workCalendar: { saturdayOff: false },
  workCalendarLoading: false,
  workCalendarSaving: false,
  selectedCorrection: null,
  selectedEmployeeAttendance: null,

  // Loading
  loading: false,
  actionLoading: false,
  todayLoading: false,
  recordsLoading: false,
  correctionsLoading: false,

  // Messages
  error: null,
  successMessage: "",

  // Filters
  month: "",
};

/* =========================================================
   SLICE
========================================================= */

const attendanceSlice = createSlice({
  name: "attendance",

  initialState,

  reducers: {
    clearAttendanceError: (state) => {
      state.error = null;
    },

    clearAttendanceMessage: (state) => {
      state.successMessage = "";
    },

    clearSelectedCorrection: (state) => {
      state.selectedCorrection = null;
    },

    clearSelectedEmployeeAttendance: (state) => {
      state.selectedEmployeeAttendance = null;
    },

    clearAttendanceData: (state) => {
      state.records = [];
      state.todayRecords = [];
      state.attendanceRecords = [];
      state.correctionRequests = [];
      state.selectedCorrection = null;
      state.selectedEmployeeAttendance = null;
    },
  },

  extraReducers: (builder) => {
    builder

      /* =====================================================
         GET MY ATTENDANCE
      ===================================================== */

      .addCase(getMyAttendance.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(getMyAttendance.fulfilled, (state, action) => {
        state.loading = false;

        const payload = action.payload;

        state.records =
          payload?.records ||
          payload?.data ||
          (Array.isArray(payload) ? payload : []);

        state.month =
          payload?.month ||
          state.month;
      })

      .addCase(getMyAttendance.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload ||
          "Failed to fetch attendance";
      })

      .addCase(getCompanyWorkCalendar.pending, (state) => {
        state.workCalendarLoading = true;
      })
      .addCase(getCompanyWorkCalendar.fulfilled, (state, action) => {
        state.workCalendarLoading = false;
        state.workCalendar =
          action.payload?.calendar || { saturdayOff: false };
      })
      .addCase(getCompanyWorkCalendar.rejected, (state, action) => {
        state.workCalendarLoading = false;
        state.error =
          action.payload || "Failed to load company work calendar";
      })
      .addCase(updateCompanyWorkCalendar.pending, (state) => {
        state.workCalendarSaving = true;
        state.error = null;
      })
      .addCase(updateCompanyWorkCalendar.fulfilled, (state, action) => {
        state.workCalendarSaving = false;
        state.workCalendar =
          action.payload?.calendar || state.workCalendar;
        state.successMessage =
          action.payload?.message || "Company work calendar updated";
      })
      .addCase(updateCompanyWorkCalendar.rejected, (state, action) => {
        state.workCalendarSaving = false;
        state.error =
          action.payload || "Failed to update company work calendar";
      })

      /* =====================================================
         CHECK IN
      ===================================================== */

      .addCase(checkIn.pending, (state) => {
        state.actionLoading = true;
        state.error = null;
      })

      .addCase(checkIn.fulfilled, (state, action) => {
        state.actionLoading = false;

        state.successMessage =
          action.payload?.message ||
          "Checked in successfully";

        const record =
          action.payload?.record ||
          action.payload?.data;

        if (record) {
          state.records.push(record);
        }
      })

      .addCase(checkIn.rejected, (state, action) => {
        state.actionLoading = false;
        state.error =
          action.payload ||
          "Failed to check in";
      })

      /* =====================================================
         CHECK OUT
      ===================================================== */

      .addCase(checkOut.pending, (state) => {
        state.actionLoading = true;
        state.error = null;
      })

      .addCase(checkOut.fulfilled, (state, action) => {
        state.actionLoading = false;

        state.successMessage =
          action.payload?.message ||
          "Checked out successfully";

        const record =
          action.payload?.record ||
          action.payload?.data;

        if (record) {
          const recordId = record.id;

          const index = state.records.findIndex(
            (item) => item.id === recordId
          );

          if (index !== -1) {
            state.records[index] = record;
          } else {
            state.records.push(record);
          }
        }
      })

      .addCase(checkOut.rejected, (state, action) => {
        state.actionLoading = false;
        state.error =
          action.payload ||
          "Failed to check out";
      })

      /* =====================================================
         START BREAK
      ===================================================== */

      .addCase(startBreak.pending, (state) => {
        state.actionLoading = true;
        state.error = null;
      })

      .addCase(startBreak.fulfilled, (state, action) => {
        state.actionLoading = false;

        state.successMessage =
          action.payload?.message ||
          "Break started successfully";

        const record =
          action.payload?.record ||
          action.payload?.data;

        if (record) {
          const index = state.records.findIndex(
            (item) => item.id === record.id
          );

          if (index !== -1) {
            state.records[index] = record;
          }
        }
      })

      .addCase(startBreak.rejected, (state, action) => {
        state.actionLoading = false;
        state.error =
          action.payload ||
          "Failed to start break";
      })

      /* =====================================================
         END BREAK
      ===================================================== */

      .addCase(endBreak.pending, (state) => {
        state.actionLoading = true;
        state.error = null;
      })

      .addCase(endBreak.fulfilled, (state, action) => {
        state.actionLoading = false;

        state.successMessage =
          action.payload?.message ||
          "Break ended successfully";

        const record =
          action.payload?.record ||
          action.payload?.data;

        if (record) {
          const index = state.records.findIndex(
            (item) => item.id === record.id
          );

          if (index !== -1) {
            state.records[index] = record;
          }
        }
      })

      .addCase(endBreak.rejected, (state, action) => {
        state.actionLoading = false;
        state.error =
          action.payload ||
          "Failed to end break";
      })

      /* =====================================================
         WORK FROM HOME
      ===================================================== */

      .addCase(markWorkFromHome.pending, (state) => {
        state.actionLoading = true;
        state.error = null;
      })

      .addCase(markWorkFromHome.fulfilled, (state, action) => {
        state.actionLoading = false;

        state.successMessage =
          action.payload?.message ||
          "Work from home marked successfully";

        const record =
          action.payload?.record ||
          action.payload?.data;

        if (record) {
          const index = state.records.findIndex(
            (item) => item.id === record.id
          );

          if (index !== -1) {
            state.records[index] = record;
          } else {
            state.records.push(record);
          }
        }
      })

      .addCase(markWorkFromHome.rejected, (state, action) => {
        state.actionLoading = false;
        state.error =
          action.payload ||
          "Failed to mark work from home";
      })

      /* =====================================================
         CREATE CORRECTION
      ===================================================== */

      .addCase(createCorrectionRequest.pending, (state) => {
        state.actionLoading = true;
        state.error = null;
      })

      .addCase(
        createCorrectionRequest.fulfilled,
        (state, action) => {
          state.actionLoading = false;

          state.successMessage =
            action.payload?.message ||
            "Correction request submitted successfully";

          const request =
            action.payload?.request ||
            action.payload?.correction ||
            action.payload?.data;

          if (request) {
            state.correctionRequests.unshift(request);
          }
        }
      )

      .addCase(
        createCorrectionRequest.rejected,
        (state, action) => {
          state.actionLoading = false;
          state.error =
            action.payload ||
            "Failed to create correction request";
        }
      )

      /* =====================================================
         TODAY ATTENDANCE
      ===================================================== */

      .addCase(getTodayAttendance.pending, (state) => {
        state.todayLoading = true;
        state.error = null;
      })

      .addCase(getTodayAttendance.fulfilled, (state, action) => {
        state.todayLoading = false;
        state.todayRecords = Array.isArray(action.payload?.employees)
          ? action.payload.employees
          : [];
      })

      .addCase(getTodayAttendance.rejected, (state, action) => {
        state.todayLoading = false;
        state.error =
          action.payload ||
          "Failed to fetch today's attendance";
      })

      /* =====================================================
         ATTENDANCE RECORDS
      ===================================================== */

      .addCase(getAttendanceRecords.pending, (state) => {
        state.recordsLoading = true;
        state.error = null;
      })

      .addCase(getAttendanceRecords.fulfilled, (state, action) => {
        state.recordsLoading = false;

        const payload = action.payload;

        state.attendanceRecords =
          payload?.records ||
          payload?.attendance ||
          payload?.data ||
          (Array.isArray(payload) ? payload : []);
      })

      .addCase(getAttendanceRecords.rejected, (state, action) => {
        state.recordsLoading = false;
        state.error =
          action.payload ||
          "Failed to fetch attendance records";
      })

      /* =====================================================
         CORRECTION REQUESTS
      ===================================================== */

      .addCase(getCorrectionRequests.pending, (state) => {
        state.correctionsLoading = true;
        state.error = null;
      })

      .addCase(
        getCorrectionRequests.fulfilled,
        (state, action) => {
          state.correctionsLoading = false;

          const payload = action.payload;

          state.correctionRequests =
            payload?.requests ||
            payload?.corrections ||
            payload?.data ||
            (Array.isArray(payload) ? payload : []);
        }
      )

      .addCase(
        getCorrectionRequests.rejected,
        (state, action) => {
          state.correctionsLoading = false;
          state.error =
            action.payload ||
            "Failed to fetch correction requests";
        }
      )

      /* =====================================================
         GET SINGLE CORRECTION
      ===================================================== */

      .addCase(getCorrectionById.pending, (state) => {
        state.actionLoading = true;
        state.error = null;
      })

      .addCase(getCorrectionById.fulfilled, (state, action) => {
        state.actionLoading = false;

        state.selectedCorrection =
          action.payload?.correction ||
          action.payload?.data ||
          action.payload;
      })

      .addCase(getCorrectionById.rejected, (state, action) => {
        state.actionLoading = false;
        state.error =
          action.payload ||
          "Failed to fetch correction request";
      })

      /* =====================================================
         UPDATE CORRECTION
      ===================================================== */

      .addCase(updateCorrection.pending, (state) => {
        state.actionLoading = true;
        state.error = null;
      })

      .addCase(updateCorrection.fulfilled, (state, action) => {
        state.actionLoading = false;

        state.successMessage =
          action.payload?.message ||
          "Correction updated successfully";

        const updated =
          action.payload?.correction ||
          action.payload?.request ||
          action.payload?.data;

        if (updated?.id) {
          const index = state.correctionRequests.findIndex(
            (item) => item.id === updated.id
          );

          if (index !== -1) {
            state.correctionRequests[index] = updated;
          }
        }

        if (updated) {
          state.selectedCorrection = updated;
        }
      })

      .addCase(updateCorrection.rejected, (state, action) => {
        state.actionLoading = false;
        state.error =
          action.payload ||
          "Failed to update correction request";
      })

      .addCase(updateAttendanceRecord.pending, (state) => {
        state.actionLoading = true;
        state.error = null;
      })

      .addCase(updateAttendanceRecord.fulfilled, (state, action) => {
        state.actionLoading = false;
        state.successMessage =
          action.payload?.message ||
          "Attendance updated successfully";
      })

      .addCase(updateAttendanceRecord.rejected, (state, action) => {
        state.actionLoading = false;
        state.error =
          action.payload ||
          "Failed to update attendance";
      })

      /* =====================================================
         APPROVE CORRECTION
      ===================================================== */

      .addCase(approveCorrection.pending, (state) => {
        state.actionLoading = true;
        state.error = null;
      })

      .addCase(approveCorrection.fulfilled, (state, action) => {
        state.actionLoading = false;

        state.successMessage =
          action.payload?.message ||
          "Correction request approved successfully";

        const updated =
          action.payload?.correction ||
          action.payload?.request ||
          action.payload?.data;

        if (updated?.id) {
          const index = state.correctionRequests.findIndex(
            (item) => item.id === updated.id
          );

          if (index !== -1) {
            state.correctionRequests[index] = updated;
          }
        }
      })

      .addCase(approveCorrection.rejected, (state, action) => {
        state.actionLoading = false;
        state.error =
          action.payload ||
          "Failed to approve correction request";
      })

      /* =====================================================
         REJECT CORRECTION
      ===================================================== */

      .addCase(rejectCorrection.pending, (state) => {
        state.actionLoading = true;
        state.error = null;
      })

      .addCase(rejectCorrection.fulfilled, (state, action) => {
        state.actionLoading = false;

        state.successMessage =
          action.payload?.message ||
          "Correction request rejected successfully";

        const updated =
          action.payload?.correction ||
          action.payload?.request ||
          action.payload?.data;

        if (updated?.id) {
          const index = state.correctionRequests.findIndex(
            (item) => item.id === updated.id
          );

          if (index !== -1) {
            state.correctionRequests[index] = updated;
          }
        }
      })

      .addCase(rejectCorrection.rejected, (state, action) => {
        state.actionLoading = false;
        state.error =
          action.payload ||
          "Failed to reject correction request";
      })

      /* =====================================================
         EMPLOYEE ATTENDANCE BY DATE
      ===================================================== */

      .addCase(
        getEmployeeAttendanceByDate.pending,
        (state) => {
          state.actionLoading = true;
          state.error = null;
        }
      )

      .addCase(
        getEmployeeAttendanceByDate.fulfilled,
        (state, action) => {
          state.actionLoading = false;

          state.selectedEmployeeAttendance =
            action.payload?.record ||
            action.payload?.records ||
            action.payload?.data ||
            action.payload;
        }
      )

      .addCase(
        getEmployeeAttendanceByDate.rejected,
        (state, action) => {
          state.actionLoading = false;
          state.error =
            action.payload ||
            "Failed to fetch employee attendance";
        }
      );
  },
});

/* =========================================================
   ACTIONS
========================================================= */

export const {
  clearAttendanceError,
  clearAttendanceMessage,
  clearSelectedCorrection,
  clearSelectedEmployeeAttendance,
  clearAttendanceData,
} = attendanceSlice.actions;

/* =========================================================
   SELECTORS
========================================================= */

export const selectAttendance = (state) =>
  state.attendance;

export const selectMyAttendance = (state) =>
  state.attendance?.records || [];

export const selectTodayAttendance = (state) =>
  state.attendance?.todayRecords || [];

export const selectAttendanceRecords = (state) =>
  state.attendance?.attendanceRecords || [];

export const selectCorrectionRequests = (state) =>
  state.attendance?.correctionRequests || [];

export const selectAttendanceLoading = (state) =>
  state.attendance?.loading || false;

export const selectTodayAttendanceLoading = (state) =>
  state.attendance?.todayLoading || false;

export const selectAttendanceRecordsLoading = (state) =>
  state.attendance?.recordsLoading || false;

export const selectCorrectionLoading = (state) =>
  state.attendance?.correctionsLoading || false;

export const selectAttendanceActionLoading = (state) =>
  state.attendance?.actionLoading || false;

export const selectAttendanceError = (state) =>
  state.attendance?.error || null;

export const selectAttendanceSuccessMessage = (state) =>
  state.attendance?.successMessage || "";

/* =========================================================
   REDUCER
========================================================= */

export default attendanceSlice.reducer;