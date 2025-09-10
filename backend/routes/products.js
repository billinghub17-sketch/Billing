import express from 'express';
import { 
  getProducts, 
  getProduct, 
  createProduct, 
  updateProduct, 
  deleteProduct 
} from '../controllers/productController.js';
import auth from '../middleware/auth.js';
import upload from '../middleware/upload.js';
import { productValidation } from '../middleware/validation.js';

const router = express.Router();

// All routes require authentication
router.use(auth);

// Get all products
router.get('/', getProducts);

// Get single product
router.get('/:id', getProduct);

// Create product
router.post('/', upload.single('image'), productValidation, createProduct);

// Update product
router.put('/:id', upload.single('image'), productValidation, updateProduct);

// Delete product
router.delete('/:id', deleteProduct);

export default router;
