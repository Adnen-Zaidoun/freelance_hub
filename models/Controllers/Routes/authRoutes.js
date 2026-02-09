// routes/authRoutes.js
const express = require('express');
const router = express.Router();
const authController = require('../authController');
const authenticateToken = require('../../../middleware/auth');

// Debug endpoint to see what Postman is sending
router.post('/debug', (req, res) => {
  console.log('=== DEBUG ENDPOINT ===');
  console.log('Headers:', req.headers);
  console.log('Body:', req.body);
  console.log('Raw body type:', typeof req.body);
  console.log('Raw body:', JSON.stringify(req.body, null, 2));
  
  res.json({
    message: 'Debug endpoint',
    headers: req.headers,
    body: req.body,
    bodyType: typeof req.body
  });
});

// Public routes (no token required)
router.post('/register', authController.register);
router.post('/login', authController.login);
router.post('/logout', (req, res) => {
  // Stateless JWT: logout is client-side; this endpoint exists for client compatibility
  res.status(200).json({ message: 'Logged out' });
});

// Protected route example (token required)
router.get('/profile', authenticateToken, (req, res) => {
  res.json({
    message: 'This is a protected route!',
    user: {
      id: req.user.id,
      tokenIssuedAt: new Date(req.user.iat * 1000),
      tokenExpiresAt: new Date(req.user.exp * 1000)
    }
  });
});

module.exports = router;
