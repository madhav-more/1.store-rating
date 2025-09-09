import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  StarIcon,
  PencilIcon,
  TrashIcon,
  BuildingStorefrontIcon,
  CalendarDaysIcon,
  ChatBubbleLeftRightIcon
} from '@heroicons/react/24/outline';
import { getUserRatings, updateRating, deleteRating } from '../../store/slices/ratingsSlice';
import { addNotification } from '../../store/slices/uiSlice';

const UserRatings = () => {
  const dispatch = useDispatch();
  const { userRatings, isLoading } = useSelector((state) => state.ratings);
  
  const [editingRating, setEditingRating] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editData, setEditData] = useState({ rating: 5, comment: '' });

  useEffect(() => {
    dispatch(getUserRatings());
  }, [dispatch]);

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

  const handleEditRating = (rating) => {
    setEditingRating(rating);
    setEditData({
      rating: rating.rating,
      comment: rating.comment || ''
    });
    setShowEditModal(true);
  };

  const handleUpdateRating = async () => {
    if (!editingRating) return;
    
    try {
      await dispatch(updateRating({
        ratingId: editingRating._id,
        rating: editData.rating,
        comment: editData.comment
      })).unwrap();
      
      dispatch(addNotification({
        type: 'success',
        message: 'Rating updated successfully!'
      }));
      
      setShowEditModal(false);
      setEditingRating(null);
      dispatch(getUserRatings()); // Refresh ratings
    } catch (error) {
      dispatch(addNotification({
        type: 'error',
        message: error.message || 'Failed to update rating'
      }));
    }
  };

  const handleDeleteRating = async (ratingId) => {
    if (!window.confirm('Are you sure you want to delete this rating?')) {
      return;
    }
    
    try {
      await dispatch(deleteRating(ratingId)).unwrap();
      
      dispatch(addNotification({
        type: 'success',
        message: 'Rating deleted successfully!'
      }));
      
      dispatch(getUserRatings()); // Refresh ratings
    } catch (error) {
      dispatch(addNotification({
        type: 'error',
        message: error.message || 'Failed to delete rating'
      }));
    }
  };

  const averageRating = userRatings?.length > 0 
    ? (userRatings.reduce((sum, rating) => sum + rating.rating, 0) / userRatings.length).toFixed(1)
    : 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <StarIcon className="w-8 h-8 text-neon-pink mr-3" />
          <h2 className="text-2xl font-bold text-neon-pink">My Ratings</h2>
        </div>
        <div className="text-sm text-gray-400">
          {userRatings?.length || 0} ratings given
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-dark p-6 rounded-xl border border-neon-pink/20">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-neon-pink mb-2">Total Ratings</h3>
              <p className="text-3xl font-bold text-white">{userRatings?.length || 0}</p>
            </div>
            <StarIcon className="w-12 h-12 text-neon-pink opacity-70" />
          </div>
        </div>
        
        <div className="glass-dark p-6 rounded-xl border border-neon-blue/20">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-neon-blue mb-2">Average Given</h3>
              <p className="text-3xl font-bold text-white">{averageRating}</p>
            </div>
            <div className="flex">{renderStars(parseFloat(averageRating))}</div>
          </div>
        </div>
        
        <div className="glass-dark p-6 rounded-xl border border-neon-purple/20">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-neon-purple mb-2">With Comments</h3>
              <p className="text-3xl font-bold text-white">
                {userRatings?.filter(r => r.comment && r.comment.trim()).length || 0}
              </p>
            </div>
            <ChatBubbleLeftRightIcon className="w-12 h-12 text-neon-purple opacity-70" />
          </div>
        </div>
      </div>

      {/* Ratings List */}
      {isLoading ? (
        <div className="flex items-center justify-center py-12">
          <div className="spinner" />
        </div>
      ) : userRatings?.length > 0 ? (
        <div className="space-y-4">
          {userRatings.map((rating) => (
            <motion.div
              key={rating._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-dark p-6 rounded-xl border border-neon-pink/20 hover:border-neon-pink/40 transition-all"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start space-x-4 flex-1">
                  <BuildingStorefrontIcon className="w-8 h-8 text-neon-purple flex-shrink-0 mt-1" />
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-white mb-1">
                      {rating.store?.name || 'Store Name'}
                    </h3>
                    <p className="text-gray-400 text-sm mb-2">
                      {rating.store?.address || 'Store Address'}
                    </p>
                    <div className="flex items-center space-x-2 mb-3">
                      <div className="flex">{renderStars(rating.rating)}</div>
                      <span className="text-yellow-400 font-semibold">
                        {rating.rating}/5
                      </span>
                      <span className="text-gray-500 text-sm">•</span>
                      <div className="flex items-center text-gray-500 text-sm">
                        <CalendarDaysIcon className="w-4 h-4 mr-1" />
                        {new Date(rating.createdAt).toLocaleDateString()}
                      </div>
                    </div>
                    {rating.comment && (
                      <div className="bg-cyber-gray/30 p-3 rounded-lg">
                        <p className="text-gray-300 text-sm italic">
                          "{rating.comment}"
                        </p>
                      </div>
                    )}
                  </div>
                </div>
                
                <div className="flex space-x-2 ml-4">
                  <button
                    onClick={() => handleEditRating(rating)}
                    className="p-2 glass border border-neon-blue/30 hover:border-neon-blue rounded-lg transition-colors"
                    title="Edit rating"
                  >
                    <PencilIcon className="w-4 h-4 text-neon-blue" />
                  </button>
                  <button
                    onClick={() => handleDeleteRating(rating._id)}
                    className="p-2 glass border border-red-500/30 hover:border-red-500 rounded-lg transition-colors"
                    title="Delete rating"
                  >
                    <TrashIcon className="w-4 h-4 text-red-400" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <StarIcon className="w-16 h-16 text-gray-600 mx-auto mb-4" />
          <p className="text-gray-400 text-lg mb-2">No ratings yet</p>
          <p className="text-gray-500 text-sm mb-6">
            Start exploring stores and share your experiences!
          </p>
          <button
            onClick={() => window.location.href = '/user/stores'}
            className="btn-neon px-6 py-3 rounded-lg"
          >
            Browse Stores
          </button>
        </div>
      )}

      {/* Edit Rating Modal */}
      <AnimatePresence>
        {showEditModal && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="glass-dark p-6 rounded-2xl border border-neon-pink/30 w-full max-w-md"
            >
              <div className="flex items-center mb-4">
                <PencilIcon className="w-6 h-6 text-neon-pink mr-2" />
                <h3 className="text-xl font-bold text-neon-pink">Edit Rating</h3>
              </div>
              
              {editingRating && (
                <div className="mb-6">
                  <h4 className="text-white font-semibold mb-1">
                    {editingRating.store?.name}
                  </h4>
                  <p className="text-gray-400 text-sm">
                    {editingRating.store?.address}
                  </p>
                </div>
              )}
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Your Rating
                  </label>
                  <div className="flex space-x-1 mb-2">
                    {renderStars(editData.rating, true, (rating) => 
                      setEditData(prev => ({ ...prev, rating }))
                    )}
                  </div>
                  <p className="text-xs text-gray-500">
                    {editData.rating} out of 5 stars
                  </p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Comment (Optional)
                  </label>
                  <textarea
                    value={editData.comment}
                    onChange={(e) => setEditData(prev => ({ ...prev, comment: e.target.value }))}
                    placeholder="Share your experience..."
                    rows="3"
                    maxLength="500"
                    className="input-cyber w-full p-3 rounded-lg resize-none"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    {editData.comment.length}/500 characters
                  </p>
                </div>
              </div>
              
              <div className="flex space-x-3 mt-6">
                <button
                  onClick={handleUpdateRating}
                  className="btn-neon flex-1 py-2 rounded-lg"
                >
                  Update Rating
                </button>
                <button
                  onClick={() => {
                    setShowEditModal(false);
                    setEditingRating(null);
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

export default UserRatings;
