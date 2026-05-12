const { body, query, validationResult } = require('express-validator');

/**
 * Handle validation results - returns 400 with errors if validation fails
 */
const handleValidation = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: errors.array().map(e => e.msg).join(', '),
      errors: errors.array()
    });
  }
  next();
};

/**
 * Validation rules for signup
 */
const validateSignup = [
  body('name')
    .trim()
    .notEmpty().withMessage('Name is required')
    .isLength({ max: 50 }).withMessage('Name cannot exceed 50 characters'),
  body('email')
    .trim()
    .notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Please enter a valid email'),
  body('password')
    .notEmpty().withMessage('Password is required')
    .isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  handleValidation
];

/**
 * Validation rules for login
 */
const validateLogin = [
  body('email')
    .trim()
    .notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Please enter a valid email'),
  body('password')
    .notEmpty().withMessage('Password is required'),
  handleValidation
];

/**
 * Validation rules for creating/updating an application
 */
const validateApplication = [
  body('company')
    .trim()
    .notEmpty().withMessage('Company name is required')
    .isLength({ max: 100 }).withMessage('Company name cannot exceed 100 characters'),
  body('role')
    .trim()
    .notEmpty().withMessage('Role/position is required')
    .isLength({ max: 100 }).withMessage('Role cannot exceed 100 characters'),
  body('status')
    .optional()
    .isIn(['Applied', 'OA', 'Interview', 'Offer', 'Rejected'])
    .withMessage('Invalid status value'),
  body('dateApplied')
    .optional()
    .isISO8601().withMessage('Invalid date format'),
  body('notes')
    .optional()
    .isLength({ max: 5000 }).withMessage('Notes cannot exceed 5000 characters'),
  handleValidation
];

/**
 * Validation rules for creating/updating a reminder
 */
const validateReminder = [
  body('title')
    .trim()
    .notEmpty().withMessage('Reminder title is required')
    .isLength({ max: 200 }).withMessage('Title cannot exceed 200 characters'),
  body('dueDate')
    .notEmpty().withMessage('Due date is required')
    .isISO8601().withMessage('Invalid date format'),
  body('type')
    .optional()
    .isIn(['interview', 'deadline', 'follow-up', 'other'])
    .withMessage('Invalid reminder type'),
  handleValidation
];

module.exports = {
  validateSignup,
  validateLogin,
  validateApplication,
  validateReminder
};
