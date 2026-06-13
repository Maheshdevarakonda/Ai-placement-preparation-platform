const express = require('express');
const { generatePlan, getActivePlan, getPlans, updateTaskStatus } = require('../controllers/studyPlanController');
const { protect } = require('../middleware/auth');

const router = express.Router();
router.use(protect);

router.post('/generate', generatePlan);
router.get('/active', getActivePlan);
router.get('/', getPlans);
router.put('/task', updateTaskStatus);

module.exports = router;
