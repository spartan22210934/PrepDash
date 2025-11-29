import mongoose from 'mongoose';

const interviewSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  company: {
    type: String,
    required: [true, 'Please add a company name'],
    trim: true
  },
  role: {
    type: String,
    required: [true, 'Please add a role'],
    trim: true
  },
  date: {
    type: Date,
    required: [true, 'Please add an interview date']
  },
  tags: [{
    type: String,
    trim: true
  }],
  package: {
    type: String,
    trim: true
  },
  status: {
    type: String,
    enum: ['upcoming', 'completed', 'cancelled'],
    default: 'upcoming'
  },
  topicsRequired: [{
    topic: String,
    importance: {
      type: String,
      enum: ['Core', 'Optional'],
      default: 'Core'
    },
    completed: {
      type: Boolean,
      default: false
    }
  }],
  pastQuestions: [{
    question: String,
    answer: String,
    addedAt: {
      type: Date,
      default: Date.now
    }
  }],
  candidateNotes: {
    type: String,
    default: ''
  }
}, {
  timestamps: true
});

export default mongoose.model('Interview', interviewSchema);

