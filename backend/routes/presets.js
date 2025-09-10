import express from 'express';
import { 
  getPresets, 
  getPreset, 
  createPreset, 
  updatePreset, 
  deletePreset 
} from '../controllers/presetController.js';
import auth from '../middleware/auth.js';
import { presetValidation } from '../middleware/validation.js';

const router = express.Router();

// All routes require authentication
router.use(auth);

// Get all presets
router.get('/', getPresets);

// Get single preset
router.get('/:id', getPreset);

// Create preset
router.post('/', presetValidation, createPreset);

// Update preset
router.put('/:id', presetValidation, updatePreset);

// Delete preset
router.delete('/:id', deletePreset);

export default router;
