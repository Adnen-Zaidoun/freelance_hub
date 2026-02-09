// controllers/notificationController.js
const Notification = require('../Notification');

const createNotification = async (req, res) => {
  try {
    const notificationId = await Notification.create(req.body);
    res.status(201).json({ id: notificationId, ...req.body });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getNotifications = async (req, res) => {
  try {
    const notifications = await Notification.findByUserId(req.user.id);
    res.status(200).json(notifications);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { createNotification, getNotifications };
