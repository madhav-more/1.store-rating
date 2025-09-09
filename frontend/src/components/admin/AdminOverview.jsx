import { motion } from 'framer-motion';
import { 
  UsersIcon, 
  BuildingStorefrontIcon, 
  StarIcon,
  ChartBarIcon
} from '@heroicons/react/24/outline';

const AdminOverview = ({ stats, isLoading }) => {
  const statCards = [
    {
      title: 'Total Users',
      value: stats?.totalUsers || 0,
      icon: UsersIcon,
      color: 'text-neon-blue',
      bgColor: 'border-neon-blue/20'
    },
    {
      title: 'Total Stores', 
      value: stats?.totalStores || 0,
      icon: BuildingStorefrontIcon,
      color: 'text-neon-purple',
      bgColor: 'border-neon-purple/20'
    },
    {
      title: 'Total Ratings',
      value: stats?.totalRatings || 0,
      icon: StarIcon,
      color: 'text-neon-pink',
      bgColor: 'border-neon-pink/20'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {statCards.map((stat, index) => {
          const Icon = stat.icon;
          
          return (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`glass-dark p-6 rounded-xl border ${stat.bgColor} card-3d`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className={`text-lg font-semibold ${stat.color} mb-2`}>
                    {stat.title}
                  </h3>
                  <p className="text-3xl font-bold text-white">
                    {isLoading ? (
                      <div className="spinner" />
                    ) : (
                      stat.value.toLocaleString()
                    )}
                  </p>
                </div>
                <Icon className={`w-12 h-12 ${stat.color} opacity-70`} />
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* User Distribution Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="glass-dark p-6 rounded-xl border border-neon-blue/20"
      >
        <div className="flex items-center mb-4">
          <ChartBarIcon className="w-6 h-6 text-neon-blue mr-2" />
          <h3 className="text-xl font-semibold text-neon-blue">User Distribution by Role</h3>
        </div>
        
        {isLoading ? (
          <div className="flex items-center justify-center py-8">
            <div className="spinner" />
          </div>
        ) : (
          <div className="space-y-4">
            {stats?.usersByRole?.map((roleData) => {
              const percentage = stats.totalUsers > 0 ? (roleData.count / stats.totalUsers) * 100 : 0;
              const roleNames = {
                admin: 'System Administrators',
                user: 'Regular Users', 
                store_owner: 'Store Owners'
              };
              
              return (
                <div key={roleData._id} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-300 font-medium">
                      {roleNames[roleData._id] || roleData._id}
                    </span>
                    <span className="text-neon-blue font-semibold">
                      {roleData.count} ({percentage.toFixed(1)}%)
                    </span>
                  </div>
                  <div className="w-full bg-cyber-gray rounded-full h-2">
                    <div 
                      className="h-2 bg-gradient-to-r from-neon-blue to-neon-purple rounded-full transition-all duration-1000"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </motion.div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.8 }}
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        <motion.div
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="glass-dark p-6 rounded-xl border border-neon-blue/30 hover:border-neon-blue cursor-pointer"
        >
          <UsersIcon className="w-8 h-8 text-neon-blue mb-3" />
          <h4 className="text-lg font-semibold text-neon-blue mb-2">Manage Users</h4>
          <p className="text-gray-400 text-sm">
            Add, view, edit, and manage user accounts across all roles
          </p>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="glass-dark p-6 rounded-xl border border-neon-purple/30 hover:border-neon-purple cursor-pointer"
        >
          <BuildingStorefrontIcon className="w-8 h-8 text-neon-purple mb-3" />
          <h4 className="text-lg font-semibold text-neon-purple mb-2">Manage Stores</h4>
          <p className="text-gray-400 text-sm">
            View store listings, ratings, and manage store information
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default AdminOverview;
