const express = require('express');
const { getChats, getChat, sendMessage, deleteChat } = require('../controllers/coachController');
const { protect } = require('../middleware/auth');

const router = express.Router();
router.use(protect);

router.get('/', getChats);
router.post('/message', sendMessage);
router.get('/:id', getChat);
router.delete('/:id', deleteChat);

module.exports = router;
