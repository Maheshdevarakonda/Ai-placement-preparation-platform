const StudyPlan = require('../models/StudyPlan');
const { generateStudyPlan } = require('../services/aiService');
const { asyncHandler } = require('../middleware/validate');

exports.generatePlan = asyncHandler(async (req, res) => {
  const { skillLevel, placementTarget, availableHours, weakAreas, strongAreas } = req.body;

  await StudyPlan.updateMany({ user: req.user._id, isActive: true }, { isActive: false });

  const planData = await generateStudyPlan({ skillLevel, placementTarget, availableHours, weakAreas, strongAreas });

  const plan = await StudyPlan.create({
    user: req.user._id,
    skillLevel,
    placementTarget,
    availableHours,
    weakAreas,
    strongAreas,
    ...planData,
  });

  await req.user.addXP(75);
  res.status(201).json({ success: true, plan });
});

exports.getActivePlan = asyncHandler(async (req, res) => {
  const plan = await StudyPlan.findOne({ user: req.user._id, isActive: true });
  res.json({ success: true, plan });
});

exports.getPlans = asyncHandler(async (req, res) => {
  const plans = await StudyPlan.find({ user: req.user._id }).sort('-createdAt');
  res.json({ success: true, plans });
});

exports.updateTaskStatus = asyncHandler(async (req, res) => {
  const { planId, type, index, completed } = req.body;
  const plan = await StudyPlan.findOne({ _id: planId, user: req.user._id });
  if (!plan) return res.status(404).json({ success: false, message: 'Plan not found' });

  if (type === 'daily' && plan.dailyPlan[index]) plan.dailyPlan[index].completed = completed;
  if (type === 'weekly' && plan.weeklyPlan[index]) plan.weeklyPlan[index].completed = completed;
  if (type === 'monthly' && plan.monthlyPlan[index]) plan.monthlyPlan[index].completed = completed;

  const totalTasks = plan.dailyPlan.length + plan.weeklyPlan.length + plan.monthlyPlan.length;
  const completedTasks =
    plan.dailyPlan.filter((t) => t.completed).length +
    plan.weeklyPlan.filter((t) => t.completed).length +
    plan.monthlyPlan.filter((t) => t.completed).length;
  plan.progress = Math.round((completedTasks / totalTasks) * 100);

  await plan.save();
  if (completed) await req.user.addXP(15);
  res.json({ success: true, plan });
});

module.exports = exports;
