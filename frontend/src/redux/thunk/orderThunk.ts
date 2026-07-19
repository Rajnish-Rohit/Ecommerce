import { createAsyncThunk } from "@reduxjs/toolkit";
import { apiClient } from "@/api/apiClient";

export const placeOrderThunk = createAsyncThunk(
  "order/placeOrder",
  async (orderData: { shippingAddress: any; items: any[] }, { rejectWithValue }) => {
    try {
      const response = await apiClient.post("/orders", orderData, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token") || ""}`,
        },
      });
      return response.data.data;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to place order"
      );
    }
  }
);
