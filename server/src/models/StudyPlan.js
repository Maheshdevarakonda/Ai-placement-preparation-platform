const mongoose = require('mongoose');

const studyPlanSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    skillLevel: String,
    placementTarget: String,
    availableHours: Number,
    weakAreas: [String],
    strongAreas: [String],
    dailyPlan: [{ day: String, tasks: [String], duration: String, focus: String, completed: { type: Boolean, default: false } }],
    weeklyPlan: [{ week: Number, goals: [String], topics: [String], completed: { type: Boolean, default: false } }],
    monthlyPlan: [{ month: Number, milestones: [String], targetSkills: [String], completed: { type: Boolean, default: false } }],
    recommendations: [String],
    isActive: { type: Boolean, default: true },
    progress: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('StudyPlan', studyPlanSchema);
