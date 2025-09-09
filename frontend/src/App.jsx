import { Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

// Components
import Login from './components/auth/Login';
import Register from './components/auth/Register';
import AdminDashboard from './components/admin/AdminDashboard';
import UserDashboard from './components/user/UserDashboard';
import StoreOwnerDashboard from './components/storeOwner/StoreOwnerDashboard';
import ProtectedRoute from './components/common/ProtectedRoute';
import Notification from './components/common/Notification';
import CyberBackground from './components/common/CyberBackground';

function App() {
  const { user, isLoading } = useSelector((state) => state.auth);
  
  console.log('App render:', { user, isLoading, userRole: user?.role });
  
  // Show loading screen if auth is loading
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cyber-dark">
        <div className="text-center">
          <div className="spinner mb-4" />
          <p className="text-neon-blue">Loading Store Rating System...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative">
      <CyberBackground />
      <Routes>
        {/* Public Routes */}
        <Route 
          path="/login" 
          element={user ? <Navigate to={getDashboardRoute(user.role)} /> : <Login />} 
        />
        <Route 
          path="/register" 
          element={user ? <Navigate to={getDashboardRoute(user.role)} /> : <Register />} 
        />
        
        {/* Protected Routes */}
        <Route 
          path="/admin/*" 
          element={
            <ProtectedRoute requiredRole="admin">
              <AdminDashboard />
            </ProtectedRoute>
          } 
        />
        
        <Route 
          path="/user/*" 
          element={
            <ProtectedRoute requiredRole="user">
              <UserDashboard />
            </ProtectedRoute>
          } 
        />
        
        <Route 
          path="/store-owner/*" 
          element={
            <ProtectedRoute requiredRole="store_owner">
              <StoreOwnerDashboard />
            </ProtectedRoute>
          } 
        />
        
        {/* Default Route */}
        <Route 
          path="/" 
          element={
            user ? 
            <Navigate to={getDashboardRoute(user.role)} /> : 
            <Navigate to="/login" />
          } 
        />
        
        {/* Catch all route */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
      
      <Notification />
    </div>
  );
}

// Helper function to get dashboard route based on role
function getDashboardRoute(role) {
  switch (role) {
    case 'admin':
      return '/admin';
    case 'user':
      return '/user';
    case 'store_owner':
      return '/store-owner';
    default:
      return '/login';
  }
}

export default App;
