// routes/notificationRoutes.js
const express = require('express');
const router = express.Router();
const notificationController = require('../notificationController');
const auth = require('../../../middleware/auth');

router.post('/', auth, notificationController.createNotification);
router.get('/', auth, notificationController.getNotifications);

module.exports = router;
