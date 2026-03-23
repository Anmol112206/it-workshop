const express = require('express');
const router = express.Router();

// Import route modules
const userRoutes = require('./userRoutes');
const resumeRoutes = require('./resumeRoutes');
// const resumeRoutes = require('./resumeRoutes');

router.use('/users', userRoutes);
router.use('/resumes', resumeRoutes);
// router.use('/resumes', resumeRoutes);

// Example route
router.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'API is running' });
});

module.exports = router;