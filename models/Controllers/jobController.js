// controllers/jobController.js
// Fix incorrect path: Job model is in the parent directory
const Job = require('../Job');

// Create a new job (clients only)
const createJob = async (req, res) => {
  try {
    // Ensure only authenticated clients can post jobs
    if (!req.user || req.user.role !== 'client') {
      return res.status(403).json({ error: 'Only clients can post jobs' });
    }

    const { title, description, budget } = req.body || {};
    if (!title || !description || !budget) {
      return res.status(400).json({ error: 'Missing required fields: title, description, budget' });
    }

    const clientId = req.user.id;
    const jobId = await Job.create({ title, description, budget, clientId });

    const job = { id: jobId, title, description, budget, clientId, skills: [] };
    return res.status(201).json({ job });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

// Public: list all jobs (for freelancers to browse)
const getAllJobs = async (req, res) => {
  try {
    const jobs = await Job.findAll();
    // Ensure frontend shape: { jobs: [...] }
    return res.status(200).json({ jobs });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

const getJobById = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) {
      return res.status(404).json({ error: 'Job not found' });
    }
    // Consistent response shape for frontend
    return res.status(200).json({ job: { ...job, skills: Array.isArray(job.skills) ? job.skills : [] } });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

module.exports = { createJob, getAllJobs, getJobById };
