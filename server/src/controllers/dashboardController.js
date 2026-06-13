const User = require('../models/User');
const Resume = require('../models/Resume');
const Interview = require('../models/Interview');
const DSAProgress = require('../models/DSAProgress');
const { Leaderboard } = require('../models/Gamification');
const { asyncHandler } = require('../middleware/validate');

exports.getDashboard = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  const [resumeCount, interviewCount, dsaProgress] = await Promise.all([
    Resume.countDocuments({ user: req.user._id }),
    Interview.countDocuments({ user: req.user._id, status: 'completed' }),
    DSAProgress.findOne({ user: req.user._id }),
  ]);

  const recentInterviews = await Interview.find({ user: req.user._id, status: 'completed' })
    .sort('-createdAt').limit(5).select('type evaluation.overallScore createdAt');

  res.json({
    success: true,
    dashboard: {
      stats: user.stats,
      gamification: user.gamification,
      resumeCount,
      interviewCount,
      dsaTotalSolved: dsaProgress?.solvedProblems?.length || 0,
      dailyStreak: dsaProgress?.dailyStreak || 0,
      recentInterviews,
    },
  });
});

exports.getLeaderboard = asyncHandler(async (req, res) => {
  const users = await User.find()
    .sort('-gamification.xp')
    .limit(50)
    .select('name avatar gamification.xp gamification.level');

  const leaderboard = users.map((u, i) => ({
    rank: i + 1,
    name: u.name,
    avatar: u.avatar,
    xp: u.gamification.xp,
    level: u.gamification.level,
    isCurrentUser: u._id.toString() === req.user._id.toString(),
  }));

  res.json({ success: true, leaderboard });
});

exports.getAchievements = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  const allBadges = [
    { name: 'First Steps', description: 'Complete your first task', icon: '🎯', xpRequired: 0 },
    { name: 'Resume Pro', description: 'Analyze your first resume', icon: '📄', xpRequired: 50 },
    { name: 'Interview Ready', description: 'Complete a mock interview', icon: '🎤', xpRequired: 100 },
    { name: 'Code Warrior', description: 'Solve 10 DSA problems', icon: '⚔️', xpRequired: 250 },
    { name: 'Streak Master', description: 'Maintain a 7-day streak', icon: '🔥', xpRequired: 500 },
    { name: 'Placement Hero', description: 'Reach Level 10', icon: '🏆', xpRequired: 4500 },
  ];

  const earned = user.gamification.badges.map((b) => b.name);
  const badges = allBadges.map((b) => ({
    ...b,
    earned: earned.includes(b.name) || user.gamification.xp >= b.xpRequired,
  }));

  res.json({ success: true, badges, userBadges: user.gamification.badges });
});

exports.getDailyChallenge = asyncHandler(async (req, res) => {
  const challenges = [
    { id: 1, title: 'Solve 2 Array Problems', xp: 50, type: 'dsa' },
    { id: 2, title: 'Complete a Mock Interview', xp: 100, type: 'interview' },
    { id: 3, title: 'Review Your Resume', xp: 30, type: 'resume' },
    { id: 4, title: 'Chat with AI Coach', xp: 20, type: 'coach' },
    { id: 5, title: 'Study for 1 Hour', xp: 40, type: 'study' },
  ];
  const today = new Date().getDate();
  const challenge = challenges[today % challenges.length];
  res.json({ success: true, challenge });
});

module.exports = exports;
