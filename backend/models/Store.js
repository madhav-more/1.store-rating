import mongoose from 'mongoose';

const storeSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Store name is required'],
    trim: true,
    minlength: [20, 'Store name must be at least 20 characters'],
    maxlength: [60, 'Store name cannot exceed 60 characters']
  },
  email: {
    type: String,
    required: [true, 'Store email is required'],
    unique: true,
    lowercase: true,
    match: [
      /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
      'Please enter a valid email'
    ]
  },
  address: {
    type: String,
    required: [true, 'Store address is required'],
    maxlength: [400, 'Address cannot exceed 400 characters'],
    trim: true
  },
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  averageRating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  },
  totalRatings: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

// Calculate average rating when ratings change
storeSchema.methods.calculateAverageRating = async function() {
  const Rating = mongoose.model('Rating');
  const stats = await Rating.aggregate([
    {
      $match: { store: this._id }
    },
    {
      $group: {
        _id: '$store',
        avgRating: { $avg: '$rating' },
        totalRatings: { $sum: 1 }
      }
    }
  ]);

  if (stats.length > 0) {
    this.averageRating = Math.round(stats[0].avgRating * 10) / 10;
    this.totalRatings = stats[0].totalRatings;
  } else {
    this.averageRating = 0;
    this.totalRatings = 0;
  }

  await this.save();
};

const Store = mongoose.model('Store', storeSchema);

export default Store;
