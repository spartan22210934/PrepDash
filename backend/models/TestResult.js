import mongoose from 'mongoose';

const testResultSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  testType: {
    type: String,
    enum: ['aptitude', 'technical', 'mock'],
    required: true
  },
  score: {
    type: Number,
    required: true,
    min: 0,
    max: 100
  },
  totalQuestions: {
    type: Number,
    required: true
  },
  correctAnswers: {
    type: Number,
    required: true
  },
  timeSpent: {
    type: Number, // in seconds
    required: true
  },
  strengths: [{
    topic: String,
    score: Number
  }],
  weaknesses: [{
    topic: String,
    score: Number
  }],
  answers: [{
    questionId: String,
    selectedAnswer: String,
    correctAnswer: String,
    isCorrect: Boolean
  }],
  recommendedLearningPath: [{
    topic: String,
    priority: String,
    resources: [String]
  }]
}, {
  timestamps: true
});

export default mongoose.model('TestResult', testResultSchema);

