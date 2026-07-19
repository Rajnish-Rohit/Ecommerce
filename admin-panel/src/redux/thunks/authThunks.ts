import type { Dispatch } from '@reduxjs/toolkit';
import api from '../../axios/api';
import { setLoading, setAuthSuccess, setAuthError, logout } from '../slices/authSlice';

// Thunk to check authentication on mount
export const checkAuthThunk = () => async (dispatch: Dispatch) => {
  dispatch(setLoading(true));
  try {
    const response = await api.get('/auth/profile');
    if (response.data.success && response.data.data.role === 'admin') {
      const storedUser = localStorage.getItem('adminUser');
      if (storedUser) {
        dispatch(setAuthSuccess(JSON.parse(storedUser)));
      } else {
        dispatch(setAuthSuccess(response.data.data));
      }
    } else {
      dispatch(setAuthError('Unauthorized'));
    }
  } catch (error: any) {
    dispatch(setAuthError(error.response?.data?.message || 'Authentication failed'));
  }
};

// Thunk to handle login
export const loginThunk = (user: any) => (dispatch: Dispatch) => {
  localStorage.setItem('adminUser', JSON.stringify(user));
  dispatch(setAuthSuccess(user));
};

// Thunk to handle logout
export const logoutThunk = () => (dispatch: Dispatch) => {
  localStorage.removeItem('adminUser');
  dispatch(logout());
};
