import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  BuildingStorefrontIcon,
  StarIcon,
  ChartBarIcon,
  EyeIcon
} from '@heroicons/react/24/outline';
import { getAllStores } from '../../store/slices/storesSlice';
import { getUserRatings } from '../../store/slices/ratingsSlice';

const UserOverview = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { stores, isLoading: storesLoading } = useSelector((state) => state.stores);
  const { userRatings, isLoading: ratingsLoading } = useSelector((state) => state.ratings);

  useEffect(() => {
    dispatch(getAllStores({ limit: 6 })); // Get top 6 stores for preview
    dispatch(getUserRatings());
  }, [dispatch]);

  const quickStats = [
    {
      title: 'Available Stores',
      value: stores?.length || 0,
      icon: BuildingStorefrontIcon,
      color: 'text-neon-blue',
      bgColor: 'border-neon-blue/20'
    },
    {
      title: 'Your Ratings',
      value: userRatings?.length || 0,
      icon: StarIcon,
      color: 'text-neon-purple',
      bgColor: 'border-neon-purple/20'
    },
    {
      title: 'Avg Rating Given',
      value: userRatings?.length > 0 
        ? (userRatings.reduce((sum, r) => sum + r.rating, 0) / userRatings.length).toFixed(1)
        : 'N/A',
      icon: ChartBarIcon,
      color: 'text-neon-pink',
      bgColor: 'border-neon-pink/20'
    }
  ];

  const renderStars = (rating) => {
    return [...Array(5)].map((_, index) => (
      <StarIcon
        key={index}
        className={`w-4 h-4 ${
          index < Math.floor(rating) 
            ? 'text-yellow-400 fill-current' 
            : 'text-gray-600'
        }`}
      />
    ));
  };

  return (
    <div className="space-y-6">
      {/* Welcome Message */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="glass-dark p-6 rounded-xl border border-neon-blue/20"
      >
        <h2 className="text-2xl font-bold text-neon mb-2">
          Welcome back, {user?.name?.split(' ')[0]}! 👋
        </h2>
        <p className="text-gray-400">
          Ready to discover amazing stores and share your experiences? 
          Explore our collection of stores and help others make informed decisions.
        </p>
      </motion.div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {quickStats.map((stat, index) => {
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
                    {storesLoading || ratingsLoading ? (
                      <div className="spinner" />
                    ) : (
                      stat.value
                    )}
                  </p>
                </div>
                <Icon className={`w-12 h-12 ${stat.color} opacity-70`} />
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Featured Stores */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="glass-dark p-6 rounded-xl border border-neon-purple/20"
      >
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center">
            <BuildingStorefrontIcon className="w-6 h-6 text-neon-purple mr-2" />
            <h3 className="text-xl font-semibold text-neon-purple">Featured Stores</h3>
          </div>
          <Link
            to="/user/stores"
            className="text-neon-blue hover:text-neon-purple transition-colors text-sm font-medium"
          >
            View All →
          </Link>
        </div>
        
        {storesLoading ? (
          <div className="flex items-center justify-center py-8">
            <div className="spinner" />
          </div>
        ) : stores?.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {stores.slice(0, 6).map((store) => (
              <motion.div
                key={store._id}
                whileHover={{ scale: 1.02 }}
                className="glass p-4 rounded-lg border border-neon-purple/30 hover:border-neon-purple/60 transition-all"
              >
                <div className="flex items-start justify-between mb-3">
                  <BuildingStorefrontIcon className="w-6 h-6 text-neon-purple flex-shrink-0" />
                  <div className="flex items-center space-x-2">
                    <div className="flex">
                      {renderStars(store.averageRating)}
                    </div>
                    <span className="text-yellow-400 font-semibold text-sm">
                      {store.averageRating.toFixed(1)}
                    </span>
                  </div>
                </div>
                
                <h4 className="text-white font-semibold mb-2 line-clamp-2">
                  {store.name}
                </h4>
                
                <p className="text-gray-400 text-sm mb-3 line-clamp-2">
                  {store.address}
                </p>
                
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-500">
                    {store.totalRatings} ratings
                  </span>
                  <Link
                    to={`/user/stores/${store._id}`}
                    className="text-neon-blue hover:text-neon-purple transition-colors flex items-center"
                  >
                    <EyeIcon className="w-3 h-3 mr-1" />
                    View
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <BuildingStorefrontIcon className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <p className="text-gray-400">No stores available</p>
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
        <Link to="/user/stores">
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="glass-dark p-6 rounded-xl border border-neon-blue/30 hover:border-neon-blue cursor-pointer h-full"
          >
            <BuildingStorefrontIcon className="w-8 h-8 text-neon-blue mb-3" />
            <h4 className="text-lg font-semibold text-neon-blue mb-2">Browse All Stores</h4>
            <p className="text-gray-400 text-sm">
              Explore our complete collection of stores, search by location, and discover new places
            </p>
          </motion.div>
        </Link>

        <Link to="/user/ratings">
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="glass-dark p-6 rounded-xl border border-neon-purple/30 hover:border-neon-purple cursor-pointer h-full"
          >
            <StarIcon className="w-8 h-8 text-neon-purple mb-3" />
            <h4 className="text-lg font-semibold text-neon-purple mb-2">Manage Your Ratings</h4>
            <p className="text-gray-400 text-sm">
              View, edit, and manage all your store ratings and reviews
            </p>
          </motion.div>
        </Link>
      </motion.div>
    </div>
  );
};

export default UserOverview;
