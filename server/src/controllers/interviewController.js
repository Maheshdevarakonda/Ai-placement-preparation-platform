const Interview = require('../models/Interview');
const User = require('../models/User');
const { evaluateInterview, generateInterviewQuestion } = require('../services/aiService');
const { asyncHandler } = require('../middleware/validate');

exports.startInterview = asyncHandler(async (req, res) => {
  const { type, difficulty, topic } = req.body;
  const questions = [];
  for (let i = 0; i < 5; i++) {
    const q = await generateInterviewQuestion(type, difficulty, topic);
    questions.push({ ...q, answer: '', duration: 0 });
  }
  const interview = await Interview.create({
    user: req.user._id, type, difficulty, topic, questions,
  });
  res.status(201).json({ success: true, interview });
});

exports.submitAnswer = asyncHandler(async (req, res) => {
  const { questionIndex, answer, duration } = req.body;
  const interview = await Interview.findOne({ _id: req.params.id, user: req.user._id });
  if (!interview) return res.status(404).json({ success: false, message: 'Interview not found' });
  if (interview.questions[questionIndex]) {
    interview.questions[questionIndex].answer = answer;
    interview.questions[questionIndex].duration = duration;
  }
  await interview.save();
  res.json({ success: true, interview });
});

exports.completeInterview = asyncHandler(async (req, res) => {
  const interview = await Interview.findOne({ _id: req.params.id, user: req.user._id });
  if (!interview) return res.status(404).json({ success: false, message: 'Interview not found' });

  const questions = interview.questions.map((q) => q.question);
  const answers = interview.questions.map((q) => q.answer);
  const evaluation = await evaluateInterview(interview.type, questions, answers);

  interview.evaluation = evaluation;
  interview.status = 'completed';
  interview.duration = req.body.duration || 0;
  await interview.save();

  await User.findByIdAndUpdate(req.user._id, {
    'stats.interviewReadiness': evaluation.overallScore,
  });
  await req.user.addXP(100);

  res.json({ success: true, interview });
});

exports.getInterviews = asyncHandler(async (req, res) => {
  const interviews = await Interview.find({ user: req.user._id }).sort('-createdAt');
  res.json({ success: true, interviews });
});

exports.getInterview = asyncHandler(async (req, res) => {
  const interview = await Interview.findOne({ _id: req.params.id, user: req.user._id });
  if (!interview) return res.status(404).json({ success: false, message: 'Interview not found' });
  res.json({ success: true, interview });
});

module.exports = exports;
