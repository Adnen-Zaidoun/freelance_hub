// controllers/applicationController.js
// Fix incorrect path to model
const Application = require('../Application');

const applyToJob = async (req, res) => {
  try {
    const applicationId = await Application.create(req.body);
    res.status(201).json({ id: applicationId, ...req.body });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getApplicationsByFreelancer = async (req, res) => {
  try {
    const applications = await Application.findByFreelancerId(req.user.id);
    res.status(200).json(applications);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { applyToJob, getApplicationsByFreelancer };
