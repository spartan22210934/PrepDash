import mongoose from 'mongoose';

const curriculumSchema = new mongoose.Schema({
  moduleName: {
    type: String,
    required: true,
    unique: true
  },
  description: {
    type: String
  },
  videoLinks: [{
    title: String,
    url: String,
    duration: Number
  }],
  order: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

const userProgressSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  curriculum: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Curriculum',
    required: true
  },
  completedVideos: [{
    type: mongoose.Schema.Types.ObjectId
  }],
  progress: {
    type: Number,
    default: 0,
    min: 0,
    max: 100
  }
}, {
  timestamps: true
});

export const Curriculum = mongoose.model('Curriculum', curriculumSchema);
export const UserProgress = mongoose.model('UserProgress', userProgressSchema);

