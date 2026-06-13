const Chat = require('../models/Chat');
const { chatWithCoach } = require('../services/aiService');
const { asyncHandler } = require('../middleware/validate');

exports.getChats = asyncHandler(async (req, res) => {
  const chats = await Chat.find({ user: req.user._id }).select('title updatedAt messages').sort('-updatedAt');
  const summaries = chats.map((c) => ({
    _id: c._id,
    title: c.title,
    updatedAt: c.updatedAt,
    lastMessage: c.messages[c.messages.length - 1]?.content?.slice(0, 100),
  }));
  res.json({ success: true, chats: summaries });
});

exports.getChat = asyncHandler(async (req, res) => {
  const chat = await Chat.findOne({ _id: req.params.id, user: req.user._id });
  if (!chat) return res.status(404).json({ success: false, message: 'Chat not found' });
  res.json({ success: true, chat });
});

exports.sendMessage = asyncHandler(async (req, res) => {
  const { message, chatId } = req.body;
  let chat;

  if (chatId) {
    chat = await Chat.findOne({ _id: chatId, user: req.user._id });
    if (!chat) return res.status(404).json({ success: false, message: 'Chat not found' });
  } else {
    chat = await Chat.create({
      user: req.user._id,
      title: message.slice(0, 50),
      messages: [],
    });
  }

  chat.messages.push({ role: 'user', content: message });
  const history = chat.messages.slice(-10);
  const response = await chatWithCoach(message, history);
  chat.messages.push({ role: 'assistant', content: response });
  await chat.save();

  await req.user.addXP(10);
  res.json({ success: true, chat, response });
});

exports.deleteChat = asyncHandler(async (req, res) => {
  await Chat.findOneAndDelete({ _id: req.params.id, user: req.user._id });
  res.json({ success: true, message: 'Chat deleted' });
});

module.exports = exports;
