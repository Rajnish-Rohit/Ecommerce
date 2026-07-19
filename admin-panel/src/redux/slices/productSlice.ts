import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

export interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  discountPrice?: number;
  category: string;
  brand: string;
  stock: number;
  images: string[];
  tags: string[];
}

interface ProductState {
  products: Product[];
  loading: boolean;
  error: string | null;
}

const initialState: ProductState = {
  products: [],
  loading: false,
  error: null,
};

const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setProductsLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setProductsSuccess: (state, action: PayloadAction<Product[]>) => {
      state.products = action.payload;
      state.loading = false;
      state.error = null;
    },
    setProductsError: (state, action: PayloadAction<string>) => {
      state.products = [];
      state.loading = false;
      state.error = action.payload;
    },
    addProductSuccess: (state, action: PayloadAction<any>) => {
      state.loading = false;
      state.products.push(action.payload);
      state.error = null;
    },
    updateProductSuccess: (state, action: PayloadAction<any>) => {
      state.loading = false;
      const index = state.products.findIndex(p => p._id === action.payload._id);
      if (index !== -1) {
        state.products[index] = action.payload;
      }
      state.error = null;
    },
    deleteProductSuccess: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.products = state.products.filter(p => p._id !== action.payload);
      state.error = null;
    },
  },
});

export const { 
  setProductsLoading, 
  setProductsSuccess, 
  setProductsError, 
  addProductSuccess,
  updateProductSuccess,
  deleteProductSuccess
} = productSlice.actions;
export default productSlice.reducer;
