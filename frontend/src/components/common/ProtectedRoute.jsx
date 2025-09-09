import { useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children, requiredRole }) => {
  const { user, token } = useSelector((state) => state.auth);

  if (!token || !user) {
    return <Navigate to="/login" />;
  }

  if (requiredRole && user.role !== requiredRole) {
    // Redirect to appropriate dashboard based on user's actual role
    const dashboardRoutes = {
      admin: '/admin',
      user: '/user', 
      store_owner: '/store-owner'
    };
    return <Navigate to={dashboardRoutes[user.role] || '/login'} />;
  }

  return children;
};

export default ProtectedRoute;
