import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { Product } from "@/lib/products";

export type CartItem = Product & { qty: number };

interface CartState {
  items: CartItem[];
}

const getInitialCart = (): CartItem[] => {
  const saved = localStorage.getItem("nexora_cart");
  return saved ? JSON.parse(saved) : [];
};

const initialState: CartState = {
  items: getInitialCart(),
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (
      state,
      action: PayloadAction<{ product: Product; qty?: number }>
    ) => {
      const { product, qty = 1 } = action.payload;
      const existing = state.items.find((item) => item.id === product.id);
      if (existing) {
        existing.qty += qty;
      } else {
        state.items.push({ ...product, qty });
      }
      localStorage.setItem("nexora_cart", JSON.stringify(state.items));
    },
    removeFromCart: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
      localStorage.setItem("nexora_cart", JSON.stringify(state.items));
    },
    updateQty: (state, action: PayloadAction<{ id: string; delta: number }>) => {
      const { id, delta } = action.payload;
      const existing = state.items.find((item) => item.id === id);
      if (existing) {
        existing.qty = Math.max(1, existing.qty + delta);
      }
      localStorage.setItem("nexora_cart", JSON.stringify(state.items));
    },
    clearCart: (state) => {
      state.items = [];
      localStorage.setItem("nexora_cart", JSON.stringify([]));
    },
  },
});

export const { addToCart, removeFromCart, updateQty, clearCart } = cartSlice.actions;

// Selector helpers for inline values
export const selectCartItems = (state: { cart: CartState }) => state.cart.items;
export const selectCartSubtotal = (state: { cart: CartState }) =>
  state.cart.items.reduce((s, i) => s + i.price * i.qty, 0);
export const selectCartShipping = (state: { cart: CartState }) => {
  const subtotal = selectCartSubtotal(state);
  return subtotal > 500 || subtotal === 0 ? 0 : 25;
};
export const selectCartTax = (state: { cart: CartState }) =>
  Math.round(selectCartSubtotal(state) * 0.08);
export const selectCartTotal = (state: { cart: CartState }) =>
  selectCartSubtotal(state) + selectCartShipping(state) + selectCartTax(state);
export const selectCartCount = (state: { cart: CartState }) =>
  state.cart.items.reduce((c, i) => c + i.qty, 0);

export default cartSlice.reducer;
