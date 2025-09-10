import express from 'express';
import { register, login, getCurrentUser } from '../controllers/authController.js';
import auth from '../middleware/auth.js';
import { registerValidation, loginValidation } from '../middleware/validation.js';

const router = express.Router();

// Register user
router.post('/register', registerValidation, register);

// Login user
router.post('/login', loginValidation, login);

// Get current user
router.get('/me', auth, getCurrentUser);

export default router;
