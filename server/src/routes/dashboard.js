const express = require('express');
const { getDashboard, getLeaderboard, getAchievements, getDailyChallenge } = require('../controllers/dashboardController');
const { protect } = require('../middleware/auth');

const router = express.Router();
router.use(protect);

router.get('/', getDashboard);
router.get('/leaderboard', getLeaderboard);
router.get('/achievements', getAchievements);
router.get('/daily-challenge', getDailyChallenge);

module.exports = router;
