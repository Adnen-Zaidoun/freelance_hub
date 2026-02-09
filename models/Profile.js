// models/Profile.js
const pool = require('../db');

class Profile {
  static async update(userId, profileData) {
    const { bio, skills } = profileData;
    await pool.query(
      'UPDATE users SET bio = ?, skills = ? WHERE id = ?',
      [bio, skills, userId]
    );
  }

  static async findByUserId(userId) {
    const [rows] = await pool.query('SELECT * FROM users WHERE id = ?', [userId]);
    return rows[0];
  }
}

module.exports = Profile;
