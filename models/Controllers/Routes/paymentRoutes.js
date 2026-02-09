// routes/paymentRoutes.js
const express = require('express');
const router = express.Router();
const paymentController = require('../paymentController');
const auth = require('../../../middleware/auth');

router.post('/', auth, paymentController.createPayment);
router.get('/', auth, paymentController.getPayments);

module.exports = router;
