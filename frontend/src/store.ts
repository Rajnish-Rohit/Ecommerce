import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./redux/slice/cartSlice";
import authReducer from "./redux/slice/authSlice";

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    auth: authReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
