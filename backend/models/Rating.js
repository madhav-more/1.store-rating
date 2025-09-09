import mongoose from 'mongoose';

const ratingSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  store: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Store',
    required: true
  },
  rating: {
    type: Number,
    required: [true, 'Rating is required'],
    min: [1, 'Rating must be at least 1'],
    max: [5, 'Rating cannot exceed 5']
  },
  comment: {
    type: String,
    maxlength: [500, 'Comment cannot exceed 500 characters'],
    trim: true
  }
}, {
  timestamps: true
});

// Ensure one rating per user per store
ratingSchema.index({ user: 1, store: 1 }, { unique: true });

// Update store average rating after rating is saved or updated
ratingSchema.post('save', async function() {
  const Store = mongoose.model('Store');
  const store = await Store.findById(this.store);
  if (store) {
    await store.calculateAverageRating();
  }
});

// Update store average rating after rating is deleted
ratingSchema.post('deleteOne', { document: true, query: false }, async function() {
  const Store = mongoose.model('Store');
  const store = await Store.findById(this.store);
  if (store) {
    await store.calculateAverageRating();
  }
});

const Rating = mongoose.model('Rating', ratingSchema);

export default Rating;
