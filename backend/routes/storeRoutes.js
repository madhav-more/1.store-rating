import express from 'express';
import {
  getStores,
  getStoreDetails,
  getStoreOwnerDashboard
} from '../controllers/storeController.js';
import { protect, storeOwnerOnly } from '../middleware/authMiddleware.js';

const router = express.Router();

// Protected routes for all users
router.get('/', protect, getStores);
router.get('/:id', protect, getStoreDetails);

// Store owner specific routes
router.get('/owner/dashboard', protect, storeOwnerOnly, getStoreOwnerDashboard);

export default router;
