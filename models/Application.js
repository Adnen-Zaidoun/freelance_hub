// models/Application.js
const pool = require('../db');

class Application {
  static async create(applicationData) {
    const { jobId, freelancerId, proposal } = applicationData;
    const [result] = await pool.query(
      'INSERT INTO applications (job_id, freelancer_id, proposal) VALUES (?, ?, ?)',
      [jobId, freelancerId, proposal]
    );
    return result.insertId;
  }

  static async findByFreelancerId(freelancerId) {
    const [rows] = await pool.query('SELECT * FROM applications WHERE freelancer_id = ?', [freelancerId]);
    return rows;
  }
}

module.exports = Application;
