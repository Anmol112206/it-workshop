const User = require('../models/user');

// Simple authentication middleware
// Expects 'Authorization' header with user email
const auth = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ error: 'Authorization header required' });
  }

  const userEmail = authHeader; // Assuming header contains user email

  User.findByEmail(userEmail, (err, user) => {
    if (err) {
      return res.status(500).json({ error: 'Authentication error' });
    }
    if (!user) {
      return res.status(401).json({ error: 'Invalid user' });
    }

    // Attach user to request object
    req.user = user;
    next();
  });
};

module.exports = {
  auth
};