// controllers/paymentController.js
const Payment = require('../Payment');

const createPayment = async (req, res) => {
  try {
    const paymentId = await Payment.create(req.body);
    res.status(201).json({ id: paymentId, ...req.body });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getPayments = async (req, res) => {
  try {
    const payments = await Payment.findByFreelancerId(req.user.id);
    res.status(200).json(payments);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { createPayment, getPayments };
