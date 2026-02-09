// server.js
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const authRoutes = require('./models/Controllers/Routes/authRoutes');
const jobRoutes = require('./models/Controllers/Routes/jobRoutes');
const applicationRoutes = require('./models/Controllers/Routes/applicationRoutes');
const messageRoutes = require('./models/Controllers/Routes/messageRoutes');
const notificationRoutes = require('./models/Controllers/Routes/notificationRoutes');
const paymentRoutes = require('./models/Controllers/Routes/paymentRoutes');
const profileRoutes = require('./models/Controllers/Routes/profileRoutes');

const app = express();
const port = process.env.PORT || 5000;

// Middlewares
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true })); // Support form submissions from clients

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/jobs', jobRoutes);
app.use('/api/applications', applicationRoutes);
app.use('/api/messages', messageRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/profile', profileRoutes);

// Serve frontend build (web) if available
const candidateBuildDirs = [
  path.join(__dirname, 'frontend', 'dist'),
  path.join(__dirname, 'frontend', 'web-build'),
  path.join(__dirname, 'web-build'),
  path.join(__dirname, 'dist'),
];
const buildDir = candidateBuildDirs.find((p) => fs.existsSync(p));

if (buildDir) {
  console.log('Serving frontend from:', buildDir);
  app.use(express.static(buildDir));
  // SPA fallback for non-API routes
  app.get('*', (req, res) => {
    if (req.path.startsWith('/api/')) return res.status(404).end();
    res.sendFile(path.join(buildDir, 'index.html'));
  });
} else {
  console.log('No frontend build found. Skipping static serve.');
}

// Simple health check endpoint for connectivity testing
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

app.listen(port, '0.0.0.0', () => {
  console.log(`Server is running on port: ${port}`);
});