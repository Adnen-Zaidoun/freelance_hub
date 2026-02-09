// routes/profileRoutes.js
const express = require('express');
const router = express.Router();
const profileController = require('../profileController');
const auth = require('../../../middleware/auth');

router.put('/', auth, profileController.updateProfile);
router.get('/:userId', auth, profileController.getProfile);

module.exports = router;
