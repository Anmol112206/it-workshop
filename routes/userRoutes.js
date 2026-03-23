const express = require('express');
const router = express.Router();
const { register, login, verifyOTP, getUsers } = require('../controllers/userController');
const { auth } = require('../middleware/auth');

// Register route
router.post('/register', register);

// Login route (Step 1)
router.post('/login', login);

// Verify OTP route (Step 2)
router.post('/verify-otp', verifyOTP);

// Logout route (protected)
router.post('/logout', auth, (req, res) => {
  res.json({ message: 'Logged out successfully', user: req.user.email });
});

// Get users (for testing)
router.get('/', getUsers);

module.exports = router;