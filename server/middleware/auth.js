const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Protect routes – require valid JWT
const protect = async (req, res, next) => {
  let token;
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }
  if (!token) {
    return res.status(401).json({ message: 'Not authorized, no token' });
  }
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decoded.id).select('-password');
    if (!req.user) {
      return res.status(401).json({ message: 'User not found' });
    }
    if (req.user.isActive === false) {
      return res.status(403).json({ message: 'Account is deactivated. Please contact admin.' });
    }
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Not authorized, token failed' });
  }
};

// Optional: allow only certain roles
const role = (...allowed) => (req, res, next) => {
  if (!req.user) return res.status(401).json({ message: 'Not authorized' });
  if (allowed.includes(req.user.role)) return next();
  return res.status(403).json({ message: 'Access denied' });
};

module.exports = { protect, role };
