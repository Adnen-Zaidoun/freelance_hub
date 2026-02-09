// models/Job.js
const pool = require('../db');

class Job {
  static async create(jobData) {
    const { title, description, budget, clientId } = jobData;
    const sql = 'INSERT INTO jobs (title, description, budget, clientId) VALUES (?, ?, ?, ?)';
    const params = [title, description, budget, clientId];
    console.log('[Job.create] SQL:', sql, '\nparams:', params);
    const [result] = await pool.query(sql, params);
    return result.insertId;
  }

  static async findAll() {
    const [rows] = await pool.query('SELECT * FROM jobs');
    return rows;
  }

  static async findById(id) {
    const [rows] = await pool.query('SELECT * FROM jobs WHERE id = ?', [id]);
    return rows[0];
  }

  static async findByClientId(clientId) {
    const [rows] = await pool.query('SELECT * FROM jobs WHERE clientId = ?', [clientId]);
    return rows;
  }
}

module.exports = Job;
