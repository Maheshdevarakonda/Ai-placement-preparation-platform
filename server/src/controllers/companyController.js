const Company = require('../models/Company');
const { asyncHandler } = require('../middleware/validate');

exports.getCompanies = asyncHandler(async (req, res) => {
  const companies = await Company.find().select('name slug logo description difficulty avgPackage frequentlyAskedTopics');
  res.json({ success: true, companies });
});

exports.getCompany = asyncHandler(async (req, res) => {
  const company = await Company.findOne({ slug: req.params.slug });
  if (!company) return res.status(404).json({ success: false, message: 'Company not found' });
  res.json({ success: true, company });
});

exports.getQuestions = asyncHandler(async (req, res) => {
  const company = await Company.findOne({ slug: req.params.slug });
  if (!company) return res.status(404).json({ success: false, message: 'Company not found' });
  let questions = company.questions;
  if (req.query.type) questions = questions.filter((q) => q.type === req.query.type);
  if (req.query.difficulty) questions = questions.filter((q) => q.difficulty === req.query.difficulty);
  res.json({ success: true, questions });
});

exports.getExperiences = asyncHandler(async (req, res) => {
  const company = await Company.findOne({ slug: req.params.slug });
  if (!company) return res.status(404).json({ success: false, message: 'Company not found' });
  res.json({ success: true, experiences: company.experiences });
});

module.exports = exports;
