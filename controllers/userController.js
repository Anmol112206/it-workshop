const User = require('../models/user');

// Password validation function
const validatePassword = (password) => {
  const minLength = 8;
  const hasUpperCase = /[A-Z]/.test(password);
  const hasLowerCase = /[a-z]/.test(password);
  const hasNumbers = /\d/.test(password);
  const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);

  if (password.length < minLength) {
    return 'Password must be at least 8 characters long';
  }
  if (!hasUpperCase) {
    return 'Password must contain at least one uppercase letter';
  }
  if (!hasLowerCase) {
    return 'Password must contain at least one lowercase letter';
  }
  if (!hasNumbers) {
    return 'Password must contain at least one number';
  }
  if (!hasSpecialChar) {
    return 'Password must contain at least one special character';
  }
  return null;
};

// Register a new user
const register = (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }

  const passwordError = validatePassword(password);
  if (passwordError) {
    return res.status(400).json({ error: passwordError });
  }

  User.findByEmail(email, (err, existingUser) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    if (existingUser) {
      return res.status(409).json({ error: 'User already exists' });
    }

    User.create(email, password, (err, user) => {
      if (err) {
        return res.status(500).json({ error: 'Failed to create user' });
      }
      res.status(201).json({ message: 'User registered successfully', user });
    });
  });
};

// Login user (Step 1: Password verification)
const login = (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }

  User.findByEmail(email, (err, user) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const isValidPassword = User.verifyPassword(password, user.password);
    if (!isValidPassword) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Generate OTP
    const otp = User.generateOTP();
    const otpExpiry = new Date(Date.now() + 5 * 60 * 1000).toISOString(); // 5 minutes from now

    User.updateOTP(email, otp, otpExpiry, (err) => {
      if (err) {
        return res.status(500).json({ error: 'Failed to generate OTP' });
      }

      // Simulate OTP sending via console log
      console.log(`OTP for ${email}: ${otp}`);

      res.json({ message: 'OTP sent to your email. Please verify to complete login.', email });
    });
  });
};

// Verify OTP (Step 2: OTP verification)
const verifyOTP = (req, res) => {
  const { email, otp } = req.body;

  if (!email || !otp) {
    return res.status(400).json({ error: 'Email and OTP are required' });
  }

  User.findByEmail(email, (err, user) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    if (!user) {
      return res.status(401).json({ error: 'User not found' });
    }

    if (!user.otp || user.otp !== otp) {
      return res.status(401).json({ error: 'Invalid OTP' });
    }

    if (new Date(user.otp_expiry) < new Date()) {
      return res.status(401).json({ error: 'OTP has expired' });
    }

    // Clear OTP after successful verification
    User.updateOTP(email, null, null, (err) => {
      if (err) {
        console.error('Failed to clear OTP:', err);
      }
    });

    res.json({ message: 'Login successful', user: { id: user.id, email: user.email } });
  });
};

// Get all users (for testing, remove in production)
const getUsers = (req, res) => {
  const db = require('../models/database');
  db.all('SELECT id, email, created_at FROM users', [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ users: rows });
  });
};

module.exports = {
  register,
  login,
  verifyOTP,
  getUsers
};