import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export interface ProductState {
  products: any[];
  loading: boolean;
  error: string | null;
}

const initialState: ProductState = {
  products: [],
  loading: false,
  error: null,
};

const productSlice = createSlice({
  name: 'product',
  initialState,
  reducers: {
    setProductsLoading(state, action: PayloadAction<boolean>) {
      state.loading = action.payload;
    },
    setProducts(state, action: PayloadAction<any[]>) {
      state.products = action.payload;
      state.loading = false;
      state.error = null;
    },
    setProductsError(state, action: PayloadAction<string>) {
      state.error = action.payload;
      state.loading = false;
    },
  },
});

export const { setProductsLoading, setProducts, setProductsError } = productSlice.actions;
export default productSlice.reducer;
