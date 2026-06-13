const User = require('../models/User');
const Resume = require('../models/Resume');
const Interview = require('../models/Interview');
const Company = require('../models/Company');
const { asyncHandler } = require('../middleware/validate');

exports.getStats = asyncHandler(async (req, res) => {
  const [totalUsers, totalResumes, totalInterviews, totalCompanies] = await Promise.all([
    User.countDocuments(),
    Resume.countDocuments(),
    Interview.countDocuments({ status: 'completed' }),
    Company.countDocuments(),
  ]);

  const recentUsers = await User.find().sort('-createdAt').limit(10).select('name email createdAt role gamification.xp');
  const usersByMonth = await User.aggregate([
    { $group: { _id: { $dateToString: { format: '%Y-%m', date: '$createdAt' } }, count: { $sum: 1 } } },
    { $sort: { _id: 1 } },
  ]);

  res.json({
    success: true,
    stats: { totalUsers, totalResumes, totalInterviews, totalCompanies, usersByMonth, recentUsers },
  });
});

exports.getUsers = asyncHandler(async (req, res) => {
  const { search, role, page = 1, limit = 20 } = req.query;
  const query = {};
  if (search) query.$or = [{ name: new RegExp(search, 'i') }, { email: new RegExp(search, 'i') }];
  if (role) query.role = role;

  const users = await User.find(query)
    .sort('-createdAt')
    .skip((page - 1) * limit)
    .limit(Number(limit))
    .select('-password');

  const total = await User.countDocuments(query);
  res.json({ success: true, users, pagination: { total, page: Number(page), pages: Math.ceil(total / limit) } });
});

exports.updateUser = asyncHandler(async (req, res) => {
  const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true }).select('-password');
  if (!user) return res.status(404).json({ success: false, message: 'User not found' });
  res.json({ success: true, user });
});

exports.deleteUser = asyncHandler(async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ success: true, message: 'User deleted' });
});

exports.getAllResumes = asyncHandler(async (req, res) => {
  const resumes = await Resume.find().populate('user', 'name email').sort('-createdAt').limit(100);
  res.json({ success: true, resumes });
});

exports.addCompanyQuestion = asyncHandler(async (req, res) => {
  const company = await Company.findOne({ slug: req.params.slug });
  if (!company) return res.status(404).json({ success: false, message: 'Company not found' });
  company.questions.push(req.body);
  await company.save();
  res.json({ success: true, company });
});

exports.exportData = asyncHandler(async (req, res) => {
  const { type } = req.query;
  let data;
  switch (type) {
    case 'users': data = await User.find().select('-password'); break;
    case 'resumes': data = await Resume.find().populate('user', 'name email'); break;
    case 'interviews': data = await Interview.find().populate('user', 'name email'); break;
    default: return res.status(400).json({ success: false, message: 'Invalid export type' });
  }
  res.json({ success: true, data, exportedAt: new Date() });
});

module.exports = exports;
