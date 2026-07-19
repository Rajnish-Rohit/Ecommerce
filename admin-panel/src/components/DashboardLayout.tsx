import React from 'react';
import { Navigate, Outlet, useLocation, Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import { logoutThunk } from '../redux/thunks/authThunks';
import { Package, PlusCircle, LogOut, LayoutDashboard } from 'lucide-react';

export const ProtectedRoute: React.FC = () => {
  const { user, loading } = useAppSelector((state) => state.auth);
  
  if (loading) {
    return (
      <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'var(--bg-color)' }}>
        <div style={{ animation: 'spin 1s linear infinite' }}><LogOut size={32} color="var(--primary-color)" /></div>
      </div>
    );
  }
  
  if (!user || user.role !== 'admin') {
    return <Navigate to="/login" replace />;
  }
  
  return <Outlet />;
};

export const DashboardLayout: React.FC = () => {
  const { user } = useAppSelector((state) => state.auth);
  const dispatch = useAppDispatch();
  const location = useLocation();

  const handleLogout = () => {
    dispatch(logoutThunk() as any);
  };

  return (
    <div className="app-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <LayoutDashboard size={24} />
          <span>Admin Panel</span>
        </div>
        
        <nav className="sidebar-nav">
          <Link 
            to="/" 
            className={`nav-item ${location.pathname === '/' ? 'active' : ''}`}
          >
            <LayoutDashboard size={20} />
            Dashboard
          </Link>
          <Link 
            to="/products" 
            className={`nav-item ${location.pathname === '/products' ? 'active' : ''}`}
          >
            <Package size={20} />
            Products
          </Link>
          <Link 
            to="/add-product" 
            className={`nav-item ${location.pathname === '/add-product' ? 'active' : ''}`}
          >
            <PlusCircle size={20} />
            Add Product
          </Link>
        </nav>
        
        <div style={{ padding: '1.5rem', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'var(--primary-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 'bold' }}>
              {user?.name?.charAt(0).toUpperCase() || 'A'}
            </div>
            <div>
              <div style={{ fontSize: '0.875rem', fontWeight: '600', color: 'white' }}>{user?.name}</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--sidebar-text)' }}>Admin</div>
            </div>
          </div>
          <button 
            onClick={handleLogout}
            style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem', backgroundColor: 'transparent', border: '1px solid rgba(255,255,255,0.2)', color: 'var(--sidebar-text)', borderRadius: '6px', cursor: 'pointer', transition: 'all 0.2s' }}
            onMouseOver={(e) => { e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)'; e.currentTarget.style.color = 'white' }}
            onMouseOut={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = 'var(--sidebar-text)' }}
          >
            <LogOut size={16} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <header className="header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <span style={{ fontSize: '0.875rem', fontWeight: '500', color: 'var(--text-muted)' }}>
              {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </span>
          </div>
        </header>
        
        <div className="content-area">
          <Outlet />
        </div>
      </main>
    </div>
  );
};
