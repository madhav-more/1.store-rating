import Store from '../models/Store.js';
import Rating from '../models/Rating.js';

// @desc    Get all stores
// @route   GET /api/stores
// @access  Private
export const getStores = async (req, res) => {
  try {
    const { page = 1, limit = 10, search } = req.query;
    
    // Build filter object
    const filter = {};
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { address: { $regex: search, $options: 'i' } }
      ];
    }

    const stores = await Store.find(filter)
      .populate('owner', 'name email')
      .sort({ averageRating: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Store.countDocuments(filter);

    res.json({
      stores,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    console.error('Get stores error:', error);
    res.status(500).json({ 
      message: 'Server error fetching stores',
      error: error.message 
    });
  }
};

// @desc    Get store details
// @route   GET /api/stores/:id
// @access  Private
export const getStoreDetails = async (req, res) => {
  try {
    const store = await Store.findById(req.params.id)
      .populate('owner', 'name email');
    
    if (!store) {
      return res.status(404).json({ message: 'Store not found' });
    }

    // Get all ratings for this store
    const ratings = await Rating.find({ store: store._id })
      .populate('user', 'name')
      .sort({ createdAt: -1 });

    // Check if current user has rated this store
    let userRating = null;
    if (req.user) {
      userRating = await Rating.findOne({ 
        store: store._id, 
        user: req.user._id 
      });
    }

    res.json({
      store,
      ratings,
      userRating,
      totalRatings: ratings.length
    });
  } catch (error) {
    console.error('Get store details error:', error);
    res.status(500).json({ 
      message: 'Server error fetching store details',
      error: error.message 
    });
  }
};

// @desc    Get store owner dashboard
// @route   GET /api/stores/owner/dashboard
// @access  Private/StoreOwner
export const getStoreOwnerDashboard = async (req, res) => {
  try {
    // Get the store owned by the current user
    const store = await Store.findOne({ owner: req.user._id });
    
    if (!store) {
      return res.status(404).json({ message: 'Store not found for this owner' });
    }

    // Get all ratings for this store
    const ratings = await Rating.find({ store: store._id })
      .populate('user', 'name email address')
      .sort({ createdAt: -1 });

    // Calculate rating distribution
    const ratingDistribution = await Rating.aggregate([
      { $match: { store: store._id } },
      {
        $group: {
          _id: '$rating',
          count: { $sum: 1 }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    res.json({
      store,
      ratings,
      totalRatings: ratings.length,
      averageRating: store.averageRating,
      ratingDistribution
    });
  } catch (error) {
    console.error('Store owner dashboard error:', error);
    res.status(500).json({ 
      message: 'Server error fetching store dashboard',
      error: error.message 
    });
  }
};
