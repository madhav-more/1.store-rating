import Rating from '../models/Rating.js';
import Store from '../models/Store.js';

// @desc    Submit or update rating
// @route   POST /api/ratings/:storeId
// @access  Private/User
export const submitRating = async (req, res) => {
  try {
    const { rating, comment } = req.body;
    const storeId = req.params.storeId;
    const userId = req.user._id;

    // Check if store exists
    const store = await Store.findById(storeId);
    if (!store) {
      return res.status(404).json({ message: 'Store not found' });
    }

    // Check if user is trying to rate their own store
    if (store.owner.toString() === userId.toString()) {
      return res.status(400).json({ message: 'You cannot rate your own store' });
    }

    // Check if user already rated this store
    let existingRating = await Rating.findOne({ user: userId, store: storeId });

    if (existingRating) {
      // Update existing rating
      existingRating.rating = rating;
      existingRating.comment = comment || '';
      await existingRating.save();
      
      const populatedRating = await Rating.findById(existingRating._id)
        .populate('user', 'name')
        .populate('store', 'name');
      
      res.json({
        message: 'Rating updated successfully',
        rating: populatedRating
      });
    } else {
      // Create new rating
      const newRating = await Rating.create({
        user: userId,
        store: storeId,
        rating,
        comment: comment || ''
      });

      const populatedRating = await Rating.findById(newRating._id)
        .populate('user', 'name')
        .populate('store', 'name');

      res.status(201).json({
        message: 'Rating submitted successfully',
        rating: populatedRating
      });
    }
  } catch (error) {
    console.error('Submit rating error:', error);
    res.status(500).json({ 
      message: 'Server error submitting rating',
      error: error.message 
    });
  }
};

// @desc    Get user's rating for a store
// @route   GET /api/ratings/:storeId/user
// @access  Private
export const getUserRatingForStore = async (req, res) => {
  try {
    const storeId = req.params.storeId;
    const userId = req.user._id;

    const rating = await Rating.findOne({ user: userId, store: storeId })
      .populate('store', 'name');

    if (!rating) {
      return res.status(404).json({ message: 'No rating found for this store' });
    }

    res.json(rating);
  } catch (error) {
    console.error('Get user rating error:', error);
    res.status(500).json({ 
      message: 'Server error fetching user rating',
      error: error.message 
    });
  }
};

// @desc    Get all ratings by a user
// @route   GET /api/ratings/user
// @access  Private
export const getUserRatings = async (req, res) => {
  try {
    const userId = req.user._id;
    const { page = 1, limit = 10 } = req.query;

    const ratings = await Rating.find({ user: userId })
      .populate('store', 'name address averageRating')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Rating.countDocuments({ user: userId });

    res.json({
      ratings,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    console.error('Get user ratings error:', error);
    res.status(500).json({ 
      message: 'Server error fetching user ratings',
      error: error.message 
    });
  }
};

// @desc    Delete rating
// @route   DELETE /api/ratings/:ratingId
// @access  Private
export const deleteRating = async (req, res) => {
  try {
    const ratingId = req.params.ratingId;
    const userId = req.user._id;

    const rating = await Rating.findById(ratingId);
    
    if (!rating) {
      return res.status(404).json({ message: 'Rating not found' });
    }

    // Check if user owns this rating or is admin
    if (rating.user.toString() !== userId.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to delete this rating' });
    }

    await Rating.findByIdAndDelete(ratingId);

    res.json({ message: 'Rating deleted successfully' });
  } catch (error) {
    console.error('Delete rating error:', error);
    res.status(500).json({ 
      message: 'Server error deleting rating',
      error: error.message 
    });
  }
};

// @desc    Get all ratings for a store
// @route   GET /api/ratings/store/:storeId
// @access  Private
export const getStoreRatings = async (req, res) => {
  try {
    const storeId = req.params.storeId;
    const { page = 1, limit = 10 } = req.query;

    const ratings = await Rating.find({ store: storeId })
      .populate('user', 'name')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Rating.countDocuments({ store: storeId });
    
    // Get store info
    const store = await Store.findById(storeId);
    if (!store) {
      return res.status(404).json({ message: 'Store not found' });
    }

    res.json({
      ratings,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total,
      store: {
        name: store.name,
        averageRating: store.averageRating,
        totalRatings: store.totalRatings
      }
    });
  } catch (error) {
    console.error('Get store ratings error:', error);
    res.status(500).json({ 
      message: 'Server error fetching store ratings',
      error: error.message 
    });
  }
};
