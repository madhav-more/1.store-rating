import { useDispatch, useSelector } from 'react-redux';
import { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { logout } from '../../store/slices/authSlice';
import { getDashboardStats, getAllUsers, getAllStores, addUser, addStore, reset } from '../../store/slices/adminSlice';
import { addNotification } from '../../store/slices/uiSlice';
import AdminOverview from './AdminOverview';
import UserManagement from './UserManagement';
import StoreManagement from './StoreManagement';
import AdminSidebar from './AdminSidebar';

const AdminDashboard = () => {
  const dispatch = useDispatch();
  const location = useLocation();
  const { user } = useSelector((state) => state.auth);
  const { stats, isLoading, isError, message } = useSelector((state) => state.admin);

  useEffect(() => {
    dispatch(getDashboardStats());
  }, [dispatch]);

  useEffect(() => {
    if (isError) {
      dispatch(addNotification({
        type: 'error',
        message: message
      }));
      dispatch(reset());
    }
  }, [isError, message, dispatch]);

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <div className="min-h-screen relative z-10 flex">
      {/* Sidebar */}
      <AdminSidebar />
      
      {/* Main Content */}
      <div className="flex-1 p-6 ml-64">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-7xl mx-auto"
        >
          {/* Header */}
          <div className="glass-dark p-6 rounded-2xl border border-neon-blue/30 mb-6">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-3xl font-bold text-neon font-orbitron mb-2">
                  ADMIN CONTROL CENTER
                </h1>
                <p className="text-gray-400">
                  Welcome back, {user?.name}
                </p>
              </div>
              <button
                onClick={handleLogout}
                className="btn-neon px-6 py-2 rounded-lg"
              >
                LOGOUT
              </button>
            </div>
          </div>

          {/* Routes */}
          <Routes>
            <Route index element={<AdminOverview stats={stats} isLoading={isLoading} />} />
            <Route path="users" element={<UserManagement />} />
            <Route path="stores" element={<StoreManagement />} />
            <Route path="*" element={<Navigate to="/admin" replace />} />
          </Routes>
        </motion.div>
      </div>
    </div>
  );
};

export default AdminDashboard;
