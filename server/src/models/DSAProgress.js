const mongoose = require('mongoose');

const dsaProgressSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    topics: {
      arrays: { solved: { type: Number, default: 0 }, total: { type: Number, default: 25 }, easy: Number, medium: Number, hard: Number },
      strings: { solved: { type: Number, default: 0 }, total: { type: Number, default: 20 }, easy: Number, medium: Number, hard: Number },
      linkedLists: { solved: { type: Number, default: 0 }, total: { type: Number, default: 15 }, easy: Number, medium: Number, hard: Number },
      trees: { solved: { type: Number, default: 0 }, total: { type: Number, default: 20 }, easy: Number, medium: Number, hard: Number },
      graphs: { solved: { type: Number, default: 0 }, total: { type: Number, default: 18 }, easy: Number, medium: Number, hard: Number },
      dynamicProgramming: { solved: { type: Number, default: 0 }, total: { type: Number, default: 22 }, easy: Number, medium: Number, hard: Number },
    },
    sheets: {
      striverSDE: { completed: { type: Number, default: 0 }, total: { type: Number, default: 191 }, problems: [{ id: String, title: String, topic: String, difficulty: String, completed: Boolean, completedAt: Date }] },
      blind75: { completed: { type: Number, default: 0 }, total: { type: Number, default: 75 }, problems: [{ id: String, title: String, topic: String, difficulty: String, completed: Boolean, completedAt: Date }] },
      leetcode: { completed: { type: Number, default: 0 }, total: { type: Number, default: 150 }, problems: [{ id: String, title: String, topic: String, difficulty: String, completed: Boolean, completedAt: Date }] },
    },
    dailyStreak: { type: Number, default: 0 },
    longestStreak: { type: Number, default: 0 },
    lastSolvedDate: Date,
    activityHeatmap: [{ date: String, count: Number }],
    solvedProblems: [{ problemId: String, title: String, topic: String, difficulty: String, sheet: String, solvedAt: { type: Date, default: Date.now } }],
  },
  { timestamps: true }
);

module.exports = mongoose.model('DSAProgress', dsaProgressSchema);
