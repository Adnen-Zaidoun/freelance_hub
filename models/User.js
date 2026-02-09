// models/User.js
const pool = require('../db');
const bcrypt = require('bcryptjs');

class User {
  static async create(name, email, password, role) {
    try {
      console.log('Hashing password...');
      const hashedPassword = await bcrypt.hash(password, 10);

      console.log('Executing database query...');
      const [result] = await pool.query(
        'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
        [name, email, hashedPassword, role]
      );

      console.log('Database insert result:', result);
      return result.insertId;
    } catch (error) {
      console.error('User.create error:', error);
      throw error;
    }
  }

  static async findByEmail(email) {
    const [rows] = await pool.query('SELECT * FROM users WHERE email = ?', [email]);
    return rows[0];
  }

  // Prefer this when role is provided to avoid ambiguity with duplicate emails
  static async findByEmailAndRole(email, role) {
    const [rows] = await pool.query(
      'SELECT * FROM users WHERE email = ? AND role = ? ORDER BY createdAt DESC LIMIT 1',
      [email, role]
    );
    return rows[0];
  }
}

module.exports = User;