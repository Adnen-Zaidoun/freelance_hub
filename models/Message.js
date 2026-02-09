// models/Message.js
const pool = require('../db');

class Message {
  static async create(messageData) {
    const { senderId, receiverId, content } = messageData;
    const [result] = await pool.query(
      'INSERT INTO messages (sender_id, receiver_id, content) VALUES (?, ?, ?)',
      [senderId, receiverId, content]
    );
    return result.insertId;
  }

  static async findConversations(userId) {
    const [rows] = await pool.query(`
      SELECT DISTINCT
        CASE
          WHEN sender_id = ? THEN receiver_id
          ELSE sender_id
        END as other_user_id
      FROM messages
      WHERE sender_id = ? OR receiver_id = ?
    `, [userId, userId, userId]);
    return rows;
  }

  static async findConversation(userId, otherUserId) {
    const [rows] = await pool.query(`
      SELECT * FROM messages
      WHERE (sender_id = ? AND receiver_id = ?)
      OR (sender_id = ? AND receiver_id = ?)
      ORDER BY created_at
    `, [userId, otherUserId, otherUserId, userId]);
    return rows;
  }
}

module.exports = Message;
