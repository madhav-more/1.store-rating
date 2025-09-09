import User from '../models/User.js';
import Store from '../models/Store.js';
import Rating from '../models/Rating.js';

// @desc    Get dashboard statistics
// @route   GET /api/admin/stats
// @access  Private/Admin
export const getDashboardStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalStores = await Store.countDocuments();
    const totalRatings = await Rating.countDocuments();
    
    // Get user distribution by role
    const usersByRole = await User.aggregate([
      {
        $group: {
          _id: '$role',
          count: { $sum: 1 }
        }
      }
    ]);

    // Get top rated stores
    const topRatedStores = await Store.find()
      .sort({ averageRating: -1 })
      .limit(5)
      .select('name averageRating totalRatings');

    res.json({
      totalUsers,
      totalStores,
      totalRatings,
      usersByRole,
      topRatedStores
    });
  } catch (error) {
    console.error('Stats error:', error);
    res.status(500).json({ 
      message: 'Server error fetching statistics',
      error: error.message 
    });
  }
};

// @desc    Get all users
// @route   GET /api/admin/users
// @access  Private/Admin
export const getAllUsers = async (req, res) => {
  try {
    const { page = 1, limit = 10, search, role } = req.query;
    
    // Build filter object
    const filter = {};
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { address: { $regex: search, $options: 'i' } }
      ];
    }
    if (role && role !== 'all') {
      filter.role = role;
    }

    const users = await User.find(filter)
      .select('-password')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await User.countDocuments(filter);

    res.json({
      users,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    console.error('Get users error:', error);
    res.status(500).json({ 
      message: 'Server error fetching users',
      error: error.message 
    });
  }
};

// @desc    Get user details
// @route   GET /api/admin/users/:id
// @access  Private/Admin
export const getUserDetails = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    let additionalData = {};
    
    // If user is a store owner, get their store and ratings
    if (user.role === 'store_owner') {
      const store = await Store.findOne({ owner: user._id });
      const ratings = await Rating.find({ store: store._id })
        .populate('user', 'name email')
        .sort({ createdAt: -1 });
      
      additionalData = {
        store,
        ratings,
        totalRatings: ratings.length,
        averageRating: store ? store.averageRating : 0
      };
    } else if (user.role === 'user') {
      // If user is a normal user, get their submitted ratings
      const ratings = await Rating.find({ user: user._id })
        .populate('store', 'name address')
        .sort({ createdAt: -1 });
      
      additionalData = {
        ratings,
        totalRatingsGiven: ratings.length
      };
    }

    res.json({
      user,
      ...additionalData
    });
  } catch (error) {
    console.error('Get user details error:', error);
    res.status(500).json({ 
      message: 'Server error fetching user details',
      error: error.message 
    });
  }
};

// @desc    Add new user
// @route   POST /api/admin/users
// @access  Private/Admin
export const addUser = async (req, res) => {
  try {
    const { name, email, password, address, role, storeName, storeAddress } = req.body;

    // Check if user already exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // Create user data
    const userData = { name, email, password, address, role };
    
    // Add store-specific fields for store owners
    if (role === 'store_owner') {
      userData.storeName = storeName;
      userData.storeAddress = storeAddress;
    }

    // Create user
    const user = await User.create(userData);

    // If user is a store owner, create a store
    if (role === 'store_owner') {
      await Store.create({
        name: storeName,
        email: email,
        address: storeAddress,
        owner: user._id
      });
    }

    const userResponse = await User.findById(user._id).select('-password');
    res.status(201).json(userResponse);
  } catch (error) {
    console.error('Add user error:', error);
    res.status(500).json({ 
      message: 'Server error adding user',
      error: error.message 
    });
  }
};

// @desc    Get all stores
// @route   GET /api/admin/stores
// @access  Private/Admin
export const getAllStores = async (req, res) => {
  try {
    const { page = 1, limit = 10, search } = req.query;
    
    // Build filter object
    const filter = {};
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { address: { $regex: search, $options: 'i' } }
      ];
    }

    const stores = await Store.find(filter)
      .populate('owner', 'name email')
      .sort({ createdAt: -1 })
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

// @desc    Add new store
// @route   POST /api/admin/stores
// @access  Private/Admin
export const addStore = async (req, res) => {
  try {
    const { name, email, address, ownerId } = req.body;

    // Check if store email already exists
    const storeExists = await Store.findOne({ email });
    if (storeExists) {
      return res.status(400).json({ message: 'Store email already exists' });
    }

    // Verify owner exists and is a store owner
    const owner = await User.findById(ownerId);
    if (!owner) {
      return res.status(404).json({ message: 'Owner not found' });
    }
    if (owner.role !== 'store_owner') {
      return res.status(400).json({ message: 'Owner must be a store owner' });
    }

    const store = await Store.create({
      name,
      email,
      address,
      owner: ownerId
    });

    const populatedStore = await Store.findById(store._id).populate('owner', 'name email');
    res.status(201).json(populatedStore);
  } catch (error) {
    console.error('Add store error:', error);
    res.status(500).json({ 
      message: 'Server error adding store',
      error: error.message 
    });
  }
};
