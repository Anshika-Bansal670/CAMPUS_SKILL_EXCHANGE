const express = require('express');
const router = express.Router();

const {
  getAllUsers,
  getSystemStats
} = require('../controllers/adminController');

// Admin routes
router.get('/users', getAllUsers);
router.get('/stats', getSystemStats);

module.exports = router;