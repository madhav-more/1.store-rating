import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BuildingStorefrontIcon,
  StarIcon,
  MagnifyingGlassIcon,
  FunnelIcon,
  MapPinIcon,
  ChatBubbleLeftRightIcon,
  HeartIcon
} from '@heroicons/react/24/outline';
import { getAllStores } from '../../store/slices/storesSlice';
import { submitRating, getUserRating } from '../../store/slices/ratingsSlice';
import { addNotification } from '../../store/slices/uiSlice';

const StoreBrowser = () => {
  const dispatch = useDispatch();
  const { stores, isLoading } = useSelector((state) => state.stores);
  const { userRatings } = useSelector((state) => state.ratings);
  
  const [searchTerm, setSearchTerm] = useState('');
  const [ratingFilter, setRatingFilter] = useState('all');
  const [selectedStore, setSelectedStore] = useState(null);
  const [showRatingModal, setShowRatingModal] = useState(false);
  const [ratingData, setRatingData] = useState({
    rating: 5,
    comment: ''
  });

  useEffect(() => {
    dispatch(getAllStores({ search: searchTerm }));
  }, [dispatch, searchTerm]);

  const filteredStores = stores?.filter(store => {
    if (ratingFilter === 'all') return true;
    if (ratingFilter === 'high') return store.averageRating >= 4;
    if (ratingFilter === 'medium') return store.averageRating >= 2.5 && store.averageRating < 4;
    if (ratingFilter === 'low') return store.averageRating < 2.5;
    return true;
  }) || [];

  const renderStars = (rating, interactive = false, onStarClick = null) => {
    return [...Array(5)].map((_, index) => (
      <StarIcon
        key={index}
        className={`w-5 h-5 ${
          index < rating 
            ? 'text-yellow-400 fill-current' 
            : 'text-gray-600'
        } ${interactive ? 'cursor-pointer hover:text-yellow-300 transition-colors' : ''}`}
        onClick={() => interactive && onStarClick && onStarClick(index + 1)}
      />
    ));
  };

  const getUserStoreRating = (storeId) => {
    return userRatings?.find(rating => rating.store._id === storeId);
  };

  const handleRateStore = (store) => {
    const existingRating = getUserStoreRating(store._id);
    if (existingRating) {
      setRatingData({
        rating: existingRating.rating,
        comment: existingRating.comment || ''
      });
    } else {
      setRatingData({ rating: 5, comment: '' });
    }
    setSelectedStore(store);
    setShowRatingModal(true);
  };

  const handleSubmitRating = async () => {
    if (!selectedStore) return;
    
    try {
      await dispatch(submitRating({
        storeId: selectedStore._id,
        rating: ratingData.rating,
        comment: ratingData.comment
      })).unwrap();
      
      dispatch(addNotification({
        type: 'success',
        message: 'Rating submitted successfully!'
      }));
      
      setShowRatingModal(false);
      setSelectedStore(null);
      setRatingData({ rating: 5, comment: '' });
      
      // Refresh stores to get updated ratings
      dispatch(getAllStores({ search: searchTerm }));
    } catch (error) {
      dispatch(addNotification({
        type: 'error',
        message: error.message || 'Failed to submit rating'
      }));
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <BuildingStorefrontIcon className="w-8 h-8 text-neon-purple mr-3" />
          <h2 className="text-2xl font-bold text-neon-purple">Browse Stores</h2>
        </div>
        <div className="text-sm text-gray-400">
          {filteredStores.length} stores found
        </div>
      </div>

      {/* Search and Filters */}
      <div className="glass-dark p-4 rounded-xl border border-neon-purple/20">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search stores by name or address..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-cyber w-full pl-10 pr-4 py-2 rounded-lg"
            />
          </div>
          <div className="flex items-center space-x-2">
            <FunnelIcon className="w-4 h-4 text-gray-400" />
            <select
              value={ratingFilter}
              onChange={(e) => setRatingFilter(e.target.value)}
              className="input-cyber px-3 py-2 rounded-lg"
            >
              <option value="all">All Ratings</option>
              <option value="high">4+ Stars</option>
              <option value="medium">2.5-4 Stars</option>
              <option value="low">Under 2.5</option>
            </select>
          </div>
        </div>
      </div>

      {/* Stores Grid */}
      {isLoading ? (
        <div className="flex items-center justify-center py-12">
          <div className="spinner" />
        </div>
      ) : filteredStores.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredStores.map((store) => {
            const userRating = getUserStoreRating(store._id);
            
            return (
              <motion.div
                key={store._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-dark p-6 rounded-xl border border-neon-purple/20 card-3d hover:border-neon-purple/40 transition-all"
              >
                <div className="flex items-start justify-between mb-4">
                  <BuildingStorefrontIcon className="w-8 h-8 text-neon-purple flex-shrink-0" />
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
                
                <div className="flex items-start mb-3">
                  <MapPinIcon className="w-4 h-4 text-gray-400 mr-1 mt-0.5 flex-shrink-0" />
                  <p className="text-gray-400 text-sm line-clamp-2">
                    {store.address}
                  </p>
                </div>
                
                <div className="flex items-center justify-between text-sm mb-4">
                  <div className="flex items-center space-x-3">
                    <span className="text-gray-400">
                      {store.totalRatings} reviews
                    </span>
                    {userRating && (
                      <span className="text-neon-blue text-xs bg-neon-blue/10 px-2 py-1 rounded">
                        You rated: {userRating.rating}★
                      </span>
                    )}
                  </div>
                </div>
                
                <div className="flex gap-2">
                  <button
                    onClick={() => handleRateStore(store)}
                    className="flex-1 btn-neon py-2 px-3 rounded-lg text-sm flex items-center justify-center"
                  >
                    <StarIcon className="w-4 h-4 mr-1" />
                    {userRating ? 'Update' : 'Rate'}
                  </button>
                  <button className="p-2 glass border border-neon-pink/30 hover:border-neon-pink rounded-lg transition-colors">
                    <HeartIcon className="w-4 h-4 text-neon-pink" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-12">
          <BuildingStorefrontIcon className="w-16 h-16 text-gray-600 mx-auto mb-4" />
          <p className="text-gray-400 text-lg mb-2">No stores found</p>
          <p className="text-gray-500 text-sm">Try adjusting your search or filters</p>
        </div>
      )}

      {/* Rating Modal */}
      <AnimatePresence>
        {showRatingModal && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="glass-dark p-6 rounded-2xl border border-neon-purple/30 w-full max-w-md"
            >
              <div className="flex items-center mb-4">
                <StarIcon className="w-6 h-6 text-neon-purple mr-2" />
                <h3 className="text-xl font-bold text-neon-purple">Rate Store</h3>
              </div>
              
              {selectedStore && (
                <div className="mb-6">
                  <h4 className="text-white font-semibold mb-1">{selectedStore.name}</h4>
                  <p className="text-gray-400 text-sm">{selectedStore.address}</p>
                </div>
              )}
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Your Rating
                  </label>
                  <div className="flex space-x-1 mb-2">
                    {renderStars(ratingData.rating, true, (rating) => 
                      setRatingData(prev => ({ ...prev, rating }))
                    )}
                  </div>
                  <p className="text-xs text-gray-500">
                    {ratingData.rating} out of 5 stars
                  </p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Comment (Optional)
                  </label>
                  <textarea
                    value={ratingData.comment}
                    onChange={(e) => setRatingData(prev => ({ ...prev, comment: e.target.value }))}
                    placeholder="Share your experience..."
                    rows="3"
                    maxLength="500"
                    className="input-cyber w-full p-3 rounded-lg resize-none"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    {ratingData.comment.length}/500 characters
                  </p>
                </div>
              </div>
              
              <div className="flex space-x-3 mt-6">
                <button
                  onClick={handleSubmitRating}
                  className="btn-neon flex-1 py-2 rounded-lg"
                >
                  Submit Rating
                </button>
                <button
                  onClick={() => {
                    setShowRatingModal(false);
                    setSelectedStore(null);
                  }}
                  className="flex-1 py-2 rounded-lg border border-gray-600 text-gray-300 hover:bg-gray-600 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default StoreBrowser;
