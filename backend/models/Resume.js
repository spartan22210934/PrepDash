import mongoose from 'mongoose';

const resumeSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  fileName: {
    type: String,
    required: true
  },
  filePath: {
    type: String,
    required: true
  },
  fileSize: {
    type: Number
  },
  aiSuggestions: [{
    originalText: String,
    suggestedText: String,
    reason: String,
    applied: {
      type: Boolean,
      default: false
    }
  }],
  linkedInData: {
    type: mongoose.Schema.Types.Mixed
  },
  progress: {
    type: Number,
    default: 0,
    min: 0,
    max: 100
  }
}, {
  timestamps: true
});

export default mongoose.model('Resume', resumeSchema);

