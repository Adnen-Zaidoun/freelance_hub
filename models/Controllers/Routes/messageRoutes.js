// routes/messageRoutes.js
const express = require('express');
const router = express.Router();
const messageController = require('../../messageController');
const auth = require('../../../middleware/auth');

router.post('/', auth, messageController.sendMessage);
router.get('/conversations', auth, messageController.getConversations);
router.get('/conversation/:id', auth, messageController.getConversation);

module.exports = router;
