import express from 'express';
import {
  getDashboardStats,
  getAllUsers,
  getUserDetails,
  addUser,
  getAllStores,
  addStore
} from '../controllers/adminController.js';
import { protect, adminOnly } from '../middleware/authMiddleware.js';
import {
  validateUserRegistration,
  validateStore,
  handleValidationErrors
} from '../middleware/validationMiddleware.js';

const router = express.Router();

// Apply admin protection to all routes
router.use(protect);
router.use(adminOnly);

// Dashboard stats
router.get('/stats', getDashboardStats);

// User management
router.get('/users', getAllUsers);
router.get('/users/:id', getUserDetails);
router.post('/users', validateUserRegistration, handleValidationErrors, addUser);

// Store management
router.get('/stores', getAllStores);
router.post('/stores', validateStore, handleValidationErrors, addStore);

export default router;
