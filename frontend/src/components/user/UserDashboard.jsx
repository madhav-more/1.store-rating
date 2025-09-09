import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { logout } from '../../store/slices/authSlice';
import { getAllStores } from '../../store/slices/storesSlice';
import { addNotification } from '../../store/slices/uiSlice';
import UserSidebar from './UserSidebar';
import StoreBrowser from './StoreBrowser';
import UserRatings from './UserRatings';
import UserProfile from './UserProfile';
import UserOverview from './UserOverview';

const UserDashboard = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <div className="min-h-screen relative z-10 flex">
      {/* Sidebar */}
      <UserSidebar 
        isOpen={isSidebarOpen} 
        onToggle={() => setIsSidebarOpen(!isSidebarOpen)}
      />
      
      {/* Main Content */}
      <div className={`flex-1 transition-all duration-300 md:ml-64`}>
        <div className="p-6">
          {/* Header */}
          <div className="glass-dark p-6 rounded-2xl border border-neon-blue/30 mb-6">
            <div className="flex justify-between items-center">
              <div className="flex items-center">
                <button
                  onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                  className="mr-4 p-2 glass border border-neon-blue/30 hover:border-neon-blue rounded-lg transition-colors md:hidden"
                >
                  <svg className="w-5 h-5 text-neon-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                </button>
                <div>
                  <h1 className="text-3xl font-bold text-neon font-orbitron mb-2">
                    USER DASHBOARD
                  </h1>
                  <p className="text-gray-400">
                    Welcome, {user?.name}
                  </p>
                </div>
              </div>
              <button
                onClick={handleLogout}
                className="btn-neon px-6 py-2 rounded-lg"
              >
                LOGOUT
              </button>
            </div>
          </div>

          {/* Nested Routes Content */}
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <Routes>
              <Route index element={<UserOverview />} />
              <Route path="overview" element={<UserOverview />} />
              <Route path="stores" element={<StoreBrowser />} />
              <Route path="ratings" element={<UserRatings />} />
              <Route path="profile" element={<UserProfile />} />
              <Route path="*" element={<Navigate to="/user/overview" replace />} />
            </Routes>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
