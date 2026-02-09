// routes/jobRoutes.js
const express = require('express');
const router = express.Router();
// Fix incorrect relative path to controller (parent folder)
const jobController = require('../jobController');
// Use the local middleware under Routes/middleware
const auth = require('./middleware/auth');

router.post('/', auth, jobController.createJob);
router.get('/', jobController.getAllJobs);
router.get('/:id', jobController.getJobById);

module.exports = router;
