// Simple logging middleware
const logger = (req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
  next();
};

// Placeholder auth middleware
const auth = (req, res, next) => {
  // Add authentication logic here
  // For now, just pass through
  next();
};

module.exports = {
  logger,
  auth
};