const express = require('express');
const { getProgress, markProblemSolved, toggleSheetProblem, getAnalytics } = require('../controllers/dsaController');
const { protect } = require('../middleware/auth');

const router = express.Router();
router.use(protect);

router.get('/', getProgress);
router.get('/analytics', getAnalytics);
router.post('/solve', markProblemSolved);
router.post('/toggle', toggleSheetProblem);

module.exports = router;
