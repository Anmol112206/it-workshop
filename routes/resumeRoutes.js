const express = require('express');
const router = express.Router();
const { createResume, getResumesByUser, getResumeById } = require('../controllers/resumeController');
const { auth } = require('../middleware/auth');

// Create resume (protected)
router.post('/', auth, createResume);

// Get resumes by user email (protected)
router.get('/user/:userEmail', auth, getResumesByUser);

// Get resume by ID (protected)
router.get('/:id', auth, getResumeById);

module.exports = router;