import { body, validationResult } from 'express-validator';

// Validation rules for user registration
export const validateUserRegistration = [
  body('name')
    .isLength({ min: 20, max: 60 })
    .withMessage('Name must be between 20 and 60 characters')
    .trim(),
  
  body('email')
    .isEmail()
    .withMessage('Please enter a valid email')
    .normalizeEmail(),
  
  body('password')
    .isLength({ min: 8, max: 16 })
    .withMessage('Password must be between 8 and 16 characters')
    .matches(/^(?=.*[A-Z])(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?])/)
    .withMessage('Password must contain at least one uppercase letter and one special character'),
  
  body('address')
    .isLength({ max: 400 })
    .withMessage('Address cannot exceed 400 characters')
    .notEmpty()
    .withMessage('Address is required')
    .trim(),
  
  body('role')
    .isIn(['admin', 'user', 'store_owner'])
    .withMessage('Role must be admin, user, or store_owner'),
  
  // Store-specific validations
  body('storeName')
    .if(body('role').equals('store_owner'))
    .notEmpty()
    .withMessage('Store name is required for store owners')
    .isLength({ min: 20, max: 60 })
    .withMessage('Store name must be between 20 and 60 characters')
    .trim(),
  
  body('storeAddress')
    .if(body('role').equals('store_owner'))
    .notEmpty()
    .withMessage('Store address is required for store owners')
    .isLength({ max: 400 })
    .withMessage('Store address cannot exceed 400 characters')
    .trim()
];

// Validation rules for user login
export const validateUserLogin = [
  body('email')
    .isEmail()
    .withMessage('Please enter a valid email')
    .normalizeEmail(),
  
  body('password')
    .notEmpty()
    .withMessage('Password is required')
];

// Validation rules for password update
export const validatePasswordUpdate = [
  body('currentPassword')
    .notEmpty()
    .withMessage('Current password is required'),
  
  body('newPassword')
    .isLength({ min: 8, max: 16 })
    .withMessage('New password must be between 8 and 16 characters')
    .matches(/^(?=.*[A-Z])(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?])/)
    .withMessage('New password must contain at least one uppercase letter and one special character')
];

// Validation rules for store creation
export const validateStore = [
  body('name')
    .isLength({ min: 20, max: 60 })
    .withMessage('Store name must be between 20 and 60 characters')
    .trim(),
  
  body('email')
    .isEmail()
    .withMessage('Please enter a valid email')
    .normalizeEmail(),
  
  body('address')
    .isLength({ max: 400 })
    .withMessage('Address cannot exceed 400 characters')
    .notEmpty()
    .withMessage('Address is required')
    .trim()
];

// Validation rules for rating
export const validateRating = [
  body('rating')
    .isInt({ min: 1, max: 5 })
    .withMessage('Rating must be between 1 and 5'),
  
  body('comment')
    .optional()
    .isLength({ max: 500 })
    .withMessage('Comment cannot exceed 500 characters')
    .trim()
];

// Middleware to handle validation errors
export const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      message: 'Validation errors',
      errors: errors.array()
    });
  }
  next();
};
