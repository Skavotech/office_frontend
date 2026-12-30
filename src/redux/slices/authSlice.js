import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { API_URL } from "../../config/api";

const savedToken = localStorage.getItem("officeflow_token");
const savedUser = localStorage.getItem("officeflow_user");

export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async ({ username, password }, { rejectWithValue }) => {
    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username,
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        return rejectWithValue(
          data.message || "Login failed"
        );
      }

      if (data.user?.role === "employee") {
        const profileResponse = await fetch(
          `${API_URL}/employee/me`,
          {
            headers: {
              Authorization: `Bearer ${data.token}`,
            },
          }
        );
        const profileData = await profileResponse.json();

        if (!profileResponse.ok) {
          return rejectWithValue(
            profileData.message || "Unable to load employee profile"
          );
        }

        data.user = profileData.employee;
      }

      localStorage.setItem(
        "officeflow_token",
        data.token
      );

      localStorage.setItem(
        "officeflow_user",
        JSON.stringify(data.user)
      );

      return data;
    } catch {
      return rejectWithValue(
        "Unable to connect to the server"
      );
    }
  }
);

export const refreshEmployeeProfile = createAsyncThunk(
  "auth/refreshEmployeeProfile",
  async (_, { getState, rejectWithValue }) => {
    try {
      const token = getState().auth.token;
      const response = await fetch(`${API_URL}/employee/me`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await response.json();

      if (!response.ok) {
        return rejectWithValue(
          data.message || "Unable to refresh employee profile"
        );
      }

      return data.employee;
    } catch {
      return rejectWithValue("Unable to connect to the server");
    }
  }
);

export const logoutUser = createAsyncThunk(
  "auth/logoutUser",
  async (_, { getState }) => {
    const token = getState().auth.token;

    try {
      if (token) {
        await fetch(`${API_URL}/auth/logout`, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
      }
    } catch {
      // Clear the local session even if the server cannot be reached.
    } finally {
      localStorage.removeItem("officeflow_token");
      localStorage.removeItem("officeflow_user");
    }

    return true;
  }
);

const initialState = {
  user: savedUser ? JSON.parse(savedUser) : null,
  token: savedToken || null,
  isAuthenticated: !!savedToken,
  loading: false,
  error: null,
  mustChangePassword: false,
};

const authSlice = createSlice({
  name: "auth",

  initialState,

  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      state.mustChangePassword = false;
      state.error = null;

      localStorage.removeItem("officeflow_token");
      localStorage.removeItem("officeflow_user");
    },

    clearAuthError: (state) => {
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;

        state.user = action.payload.user;
        state.token = action.payload.token;
        state.isAuthenticated = true;
        state.mustChangePassword =
          action.payload.mustChangePassword;
      })

      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload || "Login failed";
      })

      .addCase(refreshEmployeeProfile.fulfilled, (state, action) => {
        state.user = action.payload;
        state.error = null;
        localStorage.setItem(
          "officeflow_user",
          JSON.stringify(action.payload)
        );
      })

      .addCase(refreshEmployeeProfile.rejected, (state, action) => {
        state.error =
          action.payload || "Unable to refresh employee profile";
      })

      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null;
        state.token = null;
        state.isAuthenticated = false;
        state.mustChangePassword = false;
        state.error = null;
      });
  },
});

export const {
  logout,
  clearAuthError,
} = authSlice.actions;

export default authSlice.reducer;
