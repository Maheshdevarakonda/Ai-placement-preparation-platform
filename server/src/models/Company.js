const mongoose = require('mongoose');

const companySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true },
    slug: { type: String, required: true, unique: true },
    logo: String,
    description: String,
    difficulty: { type: String, enum: ['easy', 'medium', 'hard', 'very-hard'] },
    avgPackage: String,
    interviewRounds: [String],
    frequentlyAskedTopics: [String],
    questions: [{
      title: String,
      type: { type: String, enum: ['dsa', 'system-design', 'behavioral', 'technical', 'hr'] },
      difficulty: String,
      frequency: { type: String, enum: ['low', 'medium', 'high', 'very-high'] },
      description: String,
      tags: [String],
    }],
    experiences: [{
      role: String,
      year: Number,
      rounds: Number,
      outcome: String,
      experience: String,
      rating: Number,
      tips: [String],
    }],
  },
  { timestamps: true }
);

module.exports = mongoose.model('Company', companySchema);
