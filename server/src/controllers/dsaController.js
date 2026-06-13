const DSAProgress = require('../models/DSAProgress');
const User = require('../models/User');
const { asyncHandler } = require('../middleware/validate');

const updateStreak = (progress) => {
  const today = new Date().toISOString().split('T')[0];
  const lastDate = progress.lastSolvedDate?.toISOString().split('T')[0];
  if (lastDate === today) return;
  const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
  if (lastDate === yesterday) {
    progress.dailyStreak += 1;
  } else {
    progress.dailyStreak = 1;
  }
  if (progress.dailyStreak > progress.longestStreak) {
    progress.longestStreak = progress.dailyStreak;
  }
  progress.lastSolvedDate = new Date();
  const heatmapEntry = progress.activityHeatmap.find((h) => h.date === today);
  if (heatmapEntry) {
    heatmapEntry.count += 1;
  } else {
    progress.activityHeatmap.push({ date: today, count: 1 });
  }
};

exports.getProgress = asyncHandler(async (req, res) => {
  let progress = await DSAProgress.findOne({ user: req.user._id });
  if (!progress) {
    progress = await DSAProgress.create({ user: req.user._id });
  }
  res.json({ success: true, progress });
});

exports.markProblemSolved = asyncHandler(async (req, res) => {
  const { problemId, title, topic, difficulty, sheet } = req.body;
  let progress = await DSAProgress.findOne({ user: req.user._id });
  if (!progress) progress = await DSAProgress.create({ user: req.user._id });

  const alreadySolved = progress.solvedProblems.some((p) => p.problemId === problemId);
  if (!alreadySolved) {
    progress.solvedProblems.push({ problemId, title, topic, difficulty, sheet });
    if (progress.topics[topic]) {
      progress.topics[topic].solved += 1;
      progress.topics[topic][difficulty] = (progress.topics[topic][difficulty] || 0) + 1;
    }
    if (sheet && progress.sheets[sheet]) {
      const problem = progress.sheets[sheet].problems.find((p) => p.id === problemId);
      if (problem) {
        problem.completed = true;
        problem.completedAt = new Date();
      }
      progress.sheets[sheet].completed += 1;
    }
    updateStreak(progress);
  }

  await progress.save();
  const totalSolved = Object.values(progress.topics).reduce((sum, t) => sum + t.solved, 0);
  const totalProblems = Object.values(progress.topics).reduce((sum, t) => sum + t.total, 0);
  const dsaProgress = Math.round((totalSolved / totalProblems) * 100);

  await User.findByIdAndUpdate(req.user._id, { 'stats.dsaProgress': dsaProgress });
  await req.user.addXP(25);

  res.json({ success: true, progress });
});

exports.toggleSheetProblem = asyncHandler(async (req, res) => {
  const { sheet, problemId } = req.body;
  let progress = await DSAProgress.findOne({ user: req.user._id });
  if (!progress) progress = await DSAProgress.create({ user: req.user._id });

  const problem = progress.sheets[sheet]?.problems.find((p) => p.id === problemId);
  if (problem) {
    problem.completed = !problem.completed;
    problem.completedAt = problem.completed ? new Date() : null;
    progress.sheets[sheet].completed = progress.sheets[sheet].problems.filter((p) => p.completed).length;
    if (problem.completed) updateStreak(progress);
  }

  await progress.save();
  res.json({ success: true, progress });
});

exports.getAnalytics = asyncHandler(async (req, res) => {
  let progress = await DSAProgress.findOne({ user: req.user._id });
  if (!progress) progress = await DSAProgress.create({ user: req.user._id });

  const topicStats = Object.entries(progress.topics).map(([name, data]) => ({
    name: name.replace(/([A-Z])/g, ' $1').trim(),
    solved: data.solved,
    total: data.total,
    percentage: Math.round((data.solved / data.total) * 100),
    easy: data.easy || 0,
    medium: data.medium || 0,
    hard: data.hard || 0,
  }));

  res.json({
    success: true,
    analytics: {
      topicStats,
      dailyStreak: progress.dailyStreak,
      longestStreak: progress.longestStreak,
      heatmap: progress.activityHeatmap.slice(-90),
      sheets: {
        striverSDE: progress.sheets.striverSDE,
        blind75: progress.sheets.blind75,
        leetcode: progress.sheets.leetcode,
      },
      totalSolved: progress.solvedProblems.length,
    },
  });
});

module.exports = exports;
