import type { Dispatch } from '@reduxjs/toolkit';
import api from '../../axios/api';
import { 
  setProductsLoading, 
  setProductsSuccess, 
  setProductsError, 
  addProductSuccess,
  updateProductSuccess,
  deleteProductSuccess 
} from '../slices/productSlice';

export const fetchProductsThunk = () => async (dispatch: Dispatch) => {
  dispatch(setProductsLoading(true));
  try {
    const response = await api.get('/products');
    if (response.data.success) {
      dispatch(setProductsSuccess(response.data.data));
    } else {
      dispatch(setProductsError('Failed to fetch products'));
    }
  } catch (error: any) {
    dispatch(setProductsError(error.response?.data?.message || 'Failed to fetch products'));
  }
};

export const createProductThunk = (productData: any) => async (dispatch: Dispatch) => {
  dispatch(setProductsLoading(true));
  try {
    const response = await api.post('/products', productData);
    if (response.data.success) {
      dispatch(addProductSuccess(response.data.data));
      return { success: true };
    }
    return { success: false, message: 'Failed to create product' };
  } catch (error: any) {
    const message = error.response?.data?.message || 'Failed to create product';
    dispatch(setProductsError(message));
    return { success: false, message };
  }
};

export const updateProductThunk = (id: string, productData: any) => async (dispatch: Dispatch) => {
  dispatch(setProductsLoading(true));
  try {
    const response = await api.put(`/products/${id}`, productData);
    if (response.data.success) {
      dispatch(updateProductSuccess(response.data.data));
      return { success: true };
    }
    return { success: false, message: 'Failed to update product' };
  } catch (error: any) {
    const message = error.response?.data?.message || 'Failed to update product';
    dispatch(setProductsError(message));
    return { success: false, message };
  }
};

export const deleteProductThunk = (id: string) => async (dispatch: Dispatch) => {
  dispatch(setProductsLoading(true));
  try {
    const response = await api.delete(`/products/${id}`);
    if (response.data.success) {
      dispatch(deleteProductSuccess(id));
      return { success: true };
    }
    return { success: false, message: 'Failed to delete product' };
  } catch (error: any) {
    const message = error.response?.data?.message || 'Failed to delete product';
    dispatch(setProductsError(message));
    return { success: false, message };
  }
};
