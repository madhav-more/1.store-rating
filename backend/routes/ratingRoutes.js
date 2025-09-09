import express from 'express';
import {
  submitRating,
  getUserRatingForStore,
  getUserRatings,
  deleteRating,
  getStoreRatings
} from '../controllers/ratingController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';
import {
  validateRating,
  handleValidationErrors
} from '../middleware/validationMiddleware.js';

const router = express.Router();

// All routes are protected
router.use(protect);

// User ratings
router.get('/user', getUserRatings);
router.post('/:storeId', authorize('user'), validateRating, handleValidationErrors, submitRating);
router.get('/:storeId/user', getUserRatingForStore);

// Store ratings
router.get('/store/:storeId', getStoreRatings);

// Delete rating (user can delete their own, admin can delete any)
router.delete('/:ratingId', deleteRating);

export default router;
