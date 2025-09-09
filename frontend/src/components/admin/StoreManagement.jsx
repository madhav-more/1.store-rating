import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { 
  BuildingStorefrontIcon, 
  PlusIcon, 
  MagnifyingGlassIcon,
  StarIcon
} from '@heroicons/react/24/outline';
import { getAllStores, addStore, reset } from '../../store/slices/adminSlice';
import { addNotification } from '../../store/slices/uiSlice';

const StoreManagement = () => {
  const dispatch = useDispatch();
  const { stores, isLoading, isSuccess, message, pagination } = useSelector((state) => state.admin);
  
  const [showAddForm, setShowAddForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    ownerId: ''
  });

  useEffect(() => {
    dispatch(getAllStores({ 
      page: currentPage, 
      search: searchTerm
    }));
  }, [dispatch, currentPage, searchTerm]);

  useEffect(() => {
    if (isSuccess && message === 'Store added successfully') {
      dispatch(addNotification({
        type: 'success',
        message: message
      }));
      setShowAddForm(false);
      setFormData({
        name: '',
        email: '',
        address: '',
        ownerId: ''
      });
      dispatch(reset());
    }
  }, [isSuccess, message, dispatch]);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(addStore(formData));
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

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
      {/* Header */}
      <div className="flex justify-between items-center">
        <div className="flex items-center">
          <BuildingStorefrontIcon className="w-8 h-8 text-neon-pink mr-3" />
          <h2 className="text-2xl font-bold text-neon-pink">Store Management</h2>
        </div>
        <button
          onClick={() => setShowAddForm(true)}
          className="btn-neon px-4 py-2 rounded-lg flex items-center"
        >
          <PlusIcon className="w-4 h-4 mr-2" />
          Add Store
        </button>
      </div>

      {/* Search */}
      <div className="glass-dark p-4 rounded-xl border border-neon-pink/20">
        <div className="relative">
          <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search stores by name or address..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input-cyber w-full pl-10 pr-4 py-2 rounded-lg"
          />
        </div>
      </div>

      {/* Stores Grid */}
      {isLoading ? (
        <div className="flex items-center justify-center py-12">
          <div className="spinner" />
        </div>
      ) : stores.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {stores.map((store) => (
            <motion.div
              key={store._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-dark p-6 rounded-xl border border-neon-pink/20 card-3d"
            >
              <div className="flex items-start justify-between mb-4">
                <BuildingStorefrontIcon className="w-8 h-8 text-neon-pink" />
                <div className="flex items-center space-x-2">
                  <div className="flex">
                    {renderStars(store.averageRating)}
                  </div>
                  <span className="text-yellow-400 font-semibold">
                    {store.averageRating.toFixed(1)}
                  </span>
                </div>
              </div>
              
              <h3 className="text-lg font-semibold text-white mb-2 line-clamp-2">
                {store.name}
              </h3>
              
              <p className="text-gray-400 text-sm mb-3 line-clamp-2">
                {store.address}
              </p>
              
              <div className="flex items-center justify-between text-sm">
                <div>
                  <p className="text-gray-400">Owner</p>
                  <p className="text-white font-medium">
                    {store.owner?.name || 'Unknown'}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-gray-400">Ratings</p>
                  <p className="text-neon-pink font-semibold">
                    {store.totalRatings}
                  </p>
                </div>
              </div>
              
              <div className="mt-4 pt-4 border-t border-cyber-gray">
                <p className="text-xs text-gray-500">
                  Added {new Date(store.createdAt).toLocaleDateString()}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <BuildingStorefrontIcon className="w-16 h-16 text-gray-600 mx-auto mb-4" />
          <p className="text-gray-400 text-lg">No stores found</p>
        </div>
      )}

      {/* Pagination */}
      {pagination.totalPages > 1 && (
        <div className="flex justify-center">
          <div className="flex space-x-2">
            {[...Array(pagination.totalPages)].map((_, index) => (
              <button
                key={index + 1}
                onClick={() => setCurrentPage(index + 1)}
                className={`px-3 py-1 rounded ${
                  currentPage === index + 1
                    ? 'bg-neon-pink text-black'
                    : 'bg-cyber-gray text-gray-300 hover:bg-cyber-light'
                }`}
              >
                {index + 1}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Add Store Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-dark p-6 rounded-2xl border border-neon-pink/30 w-full max-w-md mx-4"
          >
            <h3 className="text-xl font-bold text-neon-pink mb-4">Add New Store</h3>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Store Name (20-60 characters)
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  minLength="20"
                  maxLength="60"
                  className="input-cyber w-full p-3 rounded-lg"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Store Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="input-cyber w-full p-3 rounded-lg"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Store Address (max 400 characters)
                </label>
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  maxLength="400"
                  rows="3"
                  className="input-cyber w-full p-3 rounded-lg resize-none"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Owner ID
                </label>
                <input
                  type="text"
                  name="ownerId"
                  value={formData.ownerId}
                  onChange={handleInputChange}
                  className="input-cyber w-full p-3 rounded-lg"
                  placeholder="Enter store owner's user ID"
                  required
                />
                <p className="text-xs text-gray-500 mt-1">
                  Must be a valid user ID with store_owner role
                </p>
              </div>

              <div className="flex space-x-3 pt-4">
                <button
                  type="submit"
                  disabled={isLoading}
                  className="btn-neon flex-1 py-2 rounded-lg disabled:opacity-50"
                >
                  {isLoading ? <div className="spinner mx-auto" /> : 'Add Store'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="flex-1 py-2 rounded-lg border border-gray-600 text-gray-300 hover:bg-gray-600 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default StoreManagement;
