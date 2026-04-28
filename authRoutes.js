const express = require('express');
const router = express.Router();
const passport = require('passport');
const upload = require('../middleware/multer');

const {
  signup,
  login,
  getCurrentUser,
  uploadProfilePic
} = require('../controllers/authController');

const { authenticateToken } = require('../middleware/authMiddleware');

// =========================
// Public Routes
// =========================

// Normal signup
router.post('/signup', upload.single('profilePic'), signup);

// Normal login
router.post('/login', login);

// =========================
// Google OAuth Routes
// =========================

// Google login/signup
router.get(
  '/google',
  passport.authenticate('google', {
    scope: ['profile', 'email'],
    prompt: 'select_account'
  })
);

// Google callback
router.get(
  '/google/callback',
  passport.authenticate('google', {
    session: false,
    failureRedirect: '/login'
  }),
  (req, res) => {
    const jwt = require('jsonwebtoken');

    const token = jwt.sign(
      { userId: req.user._id },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.redirect(`http://127.0.0.1:5500/frontend/index.html?token=${token}`);
  }
);

// =========================
// Protected Routes
// =========================

// Current logged-in user
router.get('/me', authenticateToken, getCurrentUser);

// Upload profile picture
router.put(
  '/profile/upload',
  authenticateToken,
  upload.single('profilePic'),
  uploadProfilePic
);

module.exports = router;