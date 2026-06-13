const express = require('express');
const {
  startInterview, submitAnswer, completeInterview, getInterviews, getInterview,
} = require('../controllers/interviewController');
const { protect } = require('../middleware/auth');

const router = express.Router();
router.use(protect);

router.get('/', getInterviews);
router.post('/start', startInterview);
router.get('/:id', getInterview);
router.put('/:id/answer', submitAnswer);
router.post('/:id/complete', completeInterview);

module.exports = router;
