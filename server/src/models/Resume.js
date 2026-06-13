const mongoose = require('mongoose');

const resumeSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, default: 'My Resume' },
    template: { type: String, default: 'modern' },
    theme: { type: String, default: 'blue' },
    personalInfo: {
      fullName: String,
      email: String,
      phone: String,
      location: String,
      linkedin: String,
      github: String,
      portfolio: String,
      summary: String,
    },
    experience: [{
      company: String,
      role: String,
      startDate: String,
      endDate: String,
      current: Boolean,
      description: String,
      highlights: [String],
    }],
    education: [{
      institution: String,
      degree: String,
      field: String,
      startDate: String,
      endDate: String,
      gpa: String,
    }],
    skills: [{ name: String, level: String }],
    projects: [{
      name: String,
      description: String,
      technologies: [String],
      link: String,
    }],
    certifications: [{ name: String, issuer: String, date: String }],
    uploadedFile: { filename: String, path: String, mimetype: String },
    extractedText: String,
    analysis: {
      atsScore: Number,
      missingKeywords: [String],
      formattingIssues: [String],
      grammarIssues: [String],
      improvementSuggestions: [String],
      aiFeedback: String,
      recruiterPerspective: String,
      optimizedSuggestions: [String],
      strengths: [String],
      weaknesses: [String],
      analyzedAt: Date,
    },
    isDefault: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Resume', resumeSchema);
