import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./redux/slice/cartSlice";
import authReducer from "./redux/slice/authSlice";
import productReducer from "./redux/slice/productSlice";
import orderReducer from "./redux/slice/orderSlice";

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    auth: authReducer,
    product: productReducer,
    order: orderReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
