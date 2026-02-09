// controllers/messageController.js
const Message = require('../models/Message');

const sendMessage = async (req, res) => {
  try {
    const messageId = await Message.create(req.body);
    res.status(201).json({ id: messageId, ...req.body });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getConversations = async (req, res) => {
  try {
    const conversations = await Message.findConversations(req.user.id);
    res.status(200).json(conversations);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getConversation = async (req, res) => {
  try {
    const conversation = await Message.findConversation(req.user.id, req.params.id);
    res.status(200).json(conversation);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { sendMessage, getConversations, getConversation };
