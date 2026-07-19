import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAppDispatch } from './redux/hooks';
import { checkAuthThunk } from './redux/thunks/authThunks';
import { DashboardLayout, ProtectedRoute } from './components/DashboardLayout';
import Overview from './pages/Overview';
import Login from './pages/Login';
import ProductsList from './pages/ProductsList';
import AddProduct from './pages/AddProduct';
import EditProduct from './pages/EditProduct';

const App: React.FC = () => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    // We dispatch this here to verify session/cookie on app load
    dispatch(checkAuthThunk() as any);
  }, [dispatch]);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        
        <Route element={<ProtectedRoute />}>
          <Route element={<DashboardLayout />}>
            <Route path="/" element={<Overview />} />
            <Route path="/products" element={<ProductsList />} />
            <Route path="/add-product" element={<AddProduct />} />
            <Route path="/edit-product/:id" element={<EditProduct />} />
          </Route>
        </Route>
        
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
