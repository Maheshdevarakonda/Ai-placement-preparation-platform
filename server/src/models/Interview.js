const mongoose = require('mongoose');

const interviewSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    type: { type: String, enum: ['hr', 'technical', 'behavioral'], required: true },
    difficulty: { type: String, enum: ['easy', 'medium', 'hard'], default: 'medium' },
    topic: String,
    questions: [{
      question: String,
      followUp: String,
      expectedPoints: [String],
      answer: String,
      duration: Number,
    }],
    recordingUrl: String,
    duration: Number,
    status: { type: String, enum: ['in-progress', 'completed', 'abandoned'], default: 'in-progress' },
    evaluation: {
      confidenceScore: Number,
      communicationScore: Number,
      technicalScore: Number,
      overallScore: Number,
      feedback: String,
      strengths: [String],
      weaknesses: [String],
      improvementRoadmap: [String],
      detailedAnalysis: String,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Interview', interviewSchema);
