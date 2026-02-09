// models/Notification.js
const pool = require('../db');

class Notification {
  static async create(notificationData) {
    const { userId, content } = notificationData;
    const [result] = await pool.query(
      'INSERT INTO notifications (user_id, content) VALUES (?, ?)',
      [userId, content]
    );
    return result.insertId;
  }

  static async findByUserId(userId) {
    const [rows] = await pool.query('SELECT * FROM notifications WHERE user_id = ?', [userId]);
    return rows;
  }
}

module.exports = Notification;
