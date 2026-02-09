// models/Payment.js
const pool = require('../db');

class Payment {
  static async create(paymentData) {
    const { jobId, freelancerId, amount, status } = paymentData;
    const [result] = await pool.query(
      'INSERT INTO payments (job_id, freelancer_id, amount, status) VALUES (?, ?, ?, ?)',
      [jobId, freelancerId, amount, status]
    );
    return result.insertId;
  }

  static async findByFreelancerId(freelancerId) {
    const [rows] = await pool.query('SELECT * FROM payments WHERE freelancer_id = ?', [freelancerId]);
    return rows;
  }
}

module.exports = Payment;
