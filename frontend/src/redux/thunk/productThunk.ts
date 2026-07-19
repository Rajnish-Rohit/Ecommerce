import type { AppDispatch } from '../../store';
import { apiClient } from '../../api/apiClient';
import { setProductsLoading, setProducts, setProductsError } from '../slice/productSlice';

export const getAllProductsThunk = () => async (dispatch: AppDispatch) => {
  try {
    dispatch(setProductsLoading(true));
    const response = await apiClient.get('/products');
    
    if (response.data && response.data.success) {
      dispatch(setProducts(response.data.data));
    } else {
      dispatch(setProductsError('Failed to fetch products.'));
    }
  } catch (error: any) {
    dispatch(setProductsError(error.response?.data?.message || error.message || 'An error occurred'));
  }
};
