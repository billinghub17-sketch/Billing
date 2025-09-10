import { body } from 'express-validator';

// Auth validation rules
export const registerValidation = [
  body('name', 'Name is required').not().isEmpty().trim(),
  body('email', 'Please include a valid email').isEmail().normalizeEmail(),
  body('password', 'Password must be at least 6 characters').isLength({ min: 6 })
];

export const loginValidation = [
  body('email', 'Please include a valid email').isEmail().normalizeEmail(),
  body('password', 'Password is required').exists()
];

// Product validation rules
export const productValidation = [
  body('name', 'Name is required').not().isEmpty().trim(),
  body('description', 'Description is required').not().isEmpty().trim(),
  body('price', 'Price must be a positive number').isFloat({ min: 0 })
];

export const orderValidation = [
  body('products', 'Products array is required').isArray({ min: 1 }),
  body('products.*.productId', 'Product ID is required').not().isEmpty(),
  body('products.*.quantity', 'Quantity must be a positive number').isInt({ min: 1 }),
  body('customerName', 'Customer name is required').not().isEmpty().trim(),
  
  // Email validation - validates if field exists and is not empty
  body('customerEmail')
    .if(body('customerEmail').exists().not().isEmpty())
    .isEmail()
    .normalizeEmail()
    .withMessage('Please include a valid email'),
    
  // Phone validation - validates if field exists and is not empty  
  body('customerPhone')
    .if(body('customerPhone').exists().not().isEmpty())
    .isMobilePhone('any', { strictMode: false })
    .withMessage('Please include a valid phone number')
];

export const orderStatusValidation = [
  body('status', 'Status is required').isIn(['pending', 'processing', 'completed', 'cancelled'])
];

// Preset validation rules
export const presetValidation = [
  body('name', 'Name is required').not().isEmpty().trim(),
  body('layoutConfig', 'Layout configuration is required').isObject()
];
