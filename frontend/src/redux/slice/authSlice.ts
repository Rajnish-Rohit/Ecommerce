import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import { loginUser, registerUser } from "../thunk/authThunk";

export type UserProfile = {
  name: string;
  email: string;
  phone: string;
  language: string;
  memberTier: string;
  memberSince: string;
};

interface AuthState {
  user: UserProfile | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
}

const DEFAULT_USER: UserProfile = {
  name: "Alex Doe",
  email: "alex@nexora.com",
  phone: "+44 20 7946 0021",
  language: "English (UK)",
  memberTier: "Nexora Member · Gold",
  memberSince: "2023",
};

const getInitialUser = (): UserProfile | null => {
  const saved = localStorage.getItem("nexora_user");
  const session = localStorage.getItem("nexora_session");
  if (session === "true") {
    return saved ? JSON.parse(saved) : DEFAULT_USER;
  }
  return null;
};

const initialState: AuthState = {
  user: getInitialUser(),
  isAuthenticated: getInitialUser() !== null,
  loading: false,
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setCredentials: (state, action: PayloadAction<UserProfile>) => {
      state.user = action.payload;
      state.isAuthenticated = true;
      state.error = null;
      localStorage.setItem("nexora_user", JSON.stringify(action.payload));
      localStorage.setItem("nexora_session", "true");
    },
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      state.error = null;
      localStorage.removeItem("nexora_session");
    },
    updateProfile: (state, action: PayloadAction<Partial<UserProfile>>) => {
      if (state.user) {
        state.user = { ...state.user, ...action.payload };
        localStorage.setItem("nexora_user", JSON.stringify(state.user));
      }
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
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
        state.user = action.payload;
        state.isAuthenticated = true;
        state.error = null;
        localStorage.setItem("nexora_user", JSON.stringify(action.payload));
        localStorage.setItem("nexora_session", "true");
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Login failed";
      })
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.isAuthenticated = true;
        state.error = null;
        localStorage.setItem("nexora_user", JSON.stringify(action.payload));
        localStorage.setItem("nexora_session", "true");
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Registration failed";
      });
  },
});

export const { setCredentials, logout, updateProfile, setLoading, setError } = authSlice.actions;

export const selectCurrentUser = (state: { auth: AuthState }) => state.auth.user;
export const selectIsAuthenticated = (state: { auth: AuthState }) => state.auth.isAuthenticated;
export const selectAuthLoading = (state: { auth: AuthState }) => state.auth.loading;
export const selectAuthError = (state: { auth: AuthState }) => state.auth.error;

export default authSlice.reducer;
export { DEFAULT_USER };
