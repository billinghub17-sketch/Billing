import { validationResult } from 'express-validator';
import Preset from '../models/Preset.js';

// Get all presets for a user
export const getPresets = async (req, res) => {
  try {
    const presets = await Preset.find({ userId: req.user._id }).sort({ createdAt: -1 });
    res.json(presets);
  } catch (error) {
    console.error('Get presets error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get single preset
export const getPreset = async (req, res) => {
  try {
    const preset = await Preset.findOne({
      _id: req.params.id,
      userId: req.user._id
    });

    if (!preset) {
      return res.status(404).json({ message: 'Preset not found' });
    }

    res.json(preset);
  } catch (error) {
    console.error('Get preset error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Create preset
export const createPreset = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { name, layoutConfig, isDefault } = req.body;

    // If this is set as default, unset other defaults
    if (isDefault) {
      await Preset.updateMany(
        { userId: req.user._id },
        { isDefault: false }
      );
    }

    const preset = new Preset({
      name,
      layoutConfig,
      isDefault: isDefault || false,
      userId: req.user._id
    });

    await preset.save();
    res.status(201).json(preset);
  } catch (error) {
    console.error('Create preset error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Update preset
export const updatePreset = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { name, layoutConfig, isDefault } = req.body;

    let preset = await Preset.findOne({
      _id: req.params.id,
      userId: req.user._id
    });

    if (!preset) {
      return res.status(404).json({ message: 'Preset not found' });
    }

    // If this is set as default, unset other defaults
    if (isDefault) {
      await Preset.updateMany(
        { userId: req.user._id, _id: { $ne: req.params.id } },
        { isDefault: false }
      );
    }

    preset.name = name || preset.name;
    preset.layoutConfig = layoutConfig || preset.layoutConfig;
    preset.isDefault = isDefault !== undefined ? isDefault : preset.isDefault;

    await preset.save();
    res.json(preset);
  } catch (error) {
    console.error('Update preset error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Delete preset
export const deletePreset = async (req, res) => {
  try {
    const preset = await Preset.findOneAndDelete({
      _id: req.params.id,
      userId: req.user._id
    });

    if (!preset) {
      return res.status(404).json({ message: 'Preset not found' });
    }

    res.json({ message: 'Preset removed' });
  } catch (error) {
    console.error('Delete preset error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};
