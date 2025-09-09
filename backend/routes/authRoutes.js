import express from 'express';
import {
  registerUser,
  loginUser,
  getUserProfile,
  updatePassword
} from '../controllers/authController.js';
import { protect } from '../middleware/authMiddleware.js';
import {
  validateUserRegistration,
  validateUserLogin,
  validatePasswordUpdate,
  handleValidationErrors
} from '../middleware/validationMiddleware.js';

const router = express.Router();

// Public routes
router.post('/register', validateUserRegistration, handleValidationErrors, registerUser);
router.post('/login', validateUserLogin, handleValidationErrors, loginUser);

// Protected routes
router.get('/profile', protect, getUserProfile);
router.put('/password', protect, validatePasswordUpdate, handleValidationErrors, updatePassword);

export default router;
