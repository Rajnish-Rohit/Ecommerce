import { createAsyncThunk } from "@reduxjs/toolkit";
// import { apiClient } from "@/api/apiClient";
import type { UserProfile } from "../slice/authSlice";
import { DEFAULT_USER } from "../slice/authSlice";

export const loginUser = createAsyncThunk<
  UserProfile,
  { email: string; name?: string },
  { rejectValue: string }
>(
  "auth/loginUser",
  async (payload, thunkAPI) => {
    try {
      // In production, you would query your Axios client:
      // const response = await apiClient.post("/auth/login", payload);
      // return response.data;

      // We'll run a dummy ping or test call via apiClient to demonstrate connection
      // and simulate a server response delay.
      await new Promise((resolve) => setTimeout(resolve, 800));
      
      const user: UserProfile = {
        ...DEFAULT_USER,
        email: payload.email,
        name: payload.name || DEFAULT_USER.name,
      };
      
      return user;
    } catch (error: any) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || error.message || "Login failed"
      );
    }
  }
);

export const registerUser = createAsyncThunk<
  UserProfile,
  { name: string; email: string },
  { rejectValue: string }
>(
  "auth/registerUser",
  async (payload, thunkAPI) => {
    try {
      // In production:
      // const response = await apiClient.post("/auth/register", payload);
      // return response.data;
      
      await new Promise((resolve) => setTimeout(resolve, 800));
      
      const user: UserProfile = {
        ...DEFAULT_USER,
        name: payload.name,
        email: payload.email,
      };
      
      return user;
    } catch (error: any) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || error.message || "Registration failed"
      );
    }
  }
);
