// routes/applicationRoutes.js
const express = require('express');
const router = express.Router();
// Fix incorrect relative path to controller
const applicationController = require('../applicationController');
// Use local auth under Routes/middleware
const auth = require('./middleware/auth');

router.post('/', auth, applicationController.applyToJob);
router.get('/my-applications', auth, applicationController.getApplicationsByFreelancer);

module.exports = router;

