import express from 'express';
import { 
  getOrders, 
  getOrder, 
  createOrder, 
  updateOrderStatus 
} from '../controllers/orderController.js';
import auth from '../middleware/auth.js';
import { orderValidation, orderStatusValidation } from '../middleware/validation.js';

const router = express.Router();

// All routes require authentication
router.use(auth);

// Get all orders
router.get('/', getOrders);

// Get single order
router.get('/:id', getOrder);

// Create order
router.post('/', orderValidation, createOrder);

// Update order status
router.patch('/:id/status', orderStatusValidation, updateOrderStatus);

export default router;
