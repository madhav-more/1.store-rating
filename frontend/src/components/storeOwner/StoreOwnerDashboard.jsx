import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { logout } from '../../store/slices/authSlice';

const StoreOwnerDashboard = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <div className="min-h-screen relative z-10 p-6">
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
                STORE OWNER DASHBOARD
              </h1>
              <p className="text-gray-400">
                Welcome, {user?.name}
              </p>
              {user?.storeName && (
                <p className="text-neon-blue font-semibold">
                  Store: {user.storeName}
                </p>
              )}
            </div>
            <button
              onClick={handleLogout}
              className="btn-neon px-6 py-2 rounded-lg"
            >
              LOGOUT
            </button>
          </div>
        </div>

        {/* Store Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="glass-dark p-6 rounded-xl border border-neon-blue/20">
            <h3 className="text-xl font-semibold text-neon-blue mb-2">Average Rating</h3>
            <p className="text-3xl font-bold text-white">0.0</p>
            <p className="text-sm text-gray-400">★★★★★</p>
          </div>
          
          <div className="glass-dark p-6 rounded-xl border border-neon-purple/20">
            <h3 className="text-xl font-semibold text-neon-purple mb-2">Total Ratings</h3>
            <p className="text-3xl font-bold text-white">0</p>
          </div>
          
          <div className="glass-dark p-6 rounded-xl border border-neon-pink/20">
            <h3 className="text-xl font-semibold text-neon-pink mb-2">Recent Reviews</h3>
            <p className="text-3xl font-bold text-white">0</p>
          </div>
        </div>

        {/* Ratings Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="glass-dark p-6 rounded-xl border border-neon-blue/20">
            <h3 className="text-xl font-semibold text-neon-blue mb-4">Rating Distribution</h3>
            <div className="space-y-3">
              {[5, 4, 3, 2, 1].map((stars) => (
                <div key={stars} className="flex items-center space-x-3">
                  <span className="text-yellow-400">
                    {'★'.repeat(stars)}{'☆'.repeat(5-stars)}
                  </span>
                  <div className="flex-1 bg-cyber-gray rounded-full h-2">
                    <div 
                      className="h-2 bg-gradient-to-r from-neon-blue to-neon-purple rounded-full"
                      style={{ width: '0%' }}
                    />
                  </div>
                  <span className="text-gray-400 text-sm">0</span>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-dark p-6 rounded-xl border border-neon-purple/20">
            <h3 className="text-xl font-semibold text-neon-purple mb-4">Recent Ratings</h3>
            <div className="text-center py-8 text-gray-400">
              No ratings received yet.
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="glass-dark p-4 rounded-lg border border-neon-blue/30 hover:border-neon-blue text-center"
          >
            <h4 className="font-semibold text-neon-blue">View All Ratings</h4>
            <p className="text-sm text-gray-400 mt-1">See detailed customer feedback</p>
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="glass-dark p-4 rounded-lg border border-neon-purple/30 hover:border-neon-purple text-center"
          >
            <h4 className="font-semibold text-neon-purple">Update Profile</h4>
            <p className="text-sm text-gray-400 mt-1">Change password and settings</p>
          </motion.button>
        </div>

        {/* Coming Soon Notice */}
        <div className="mt-8 glass-dark p-6 rounded-xl text-center">
          <h3 className="text-xl font-semibold text-neon mb-2">🚀 Full Analytics Coming Soon</h3>
          <p className="text-gray-400">
            Detailed rating analytics, customer insights, and store performance metrics 
            are currently under development.
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default StoreOwnerDashboard;
