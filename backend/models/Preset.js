import mongoose from 'mongoose';

const presetSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  layoutConfig: {
    type: mongoose.Schema.Types.Mixed,
    required: true
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  isDefault: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

const Preset = mongoose.model('Preset', presetSchema);

export default Preset;
