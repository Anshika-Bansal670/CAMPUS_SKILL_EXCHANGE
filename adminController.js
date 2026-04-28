const User = require('../models/User');
const Job = require('../models/Job');
const Application = require('../models/Application');

// GET /admin/users
const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password');
    
    const stats = {
      total: users.length,
      seekers: users.filter(u => u.role === 'seeker').length,
      employers: users.filter(u => u.role === 'employer').length,
      admins: users.filter(u => u.role === 'admin').length
    };
    
    res.json({ stats, users });
  } catch (error) {
    console.error('Get all users error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// GET /admin/stats
const getSystemStats = async (req, res) => {
  try {
    const userCount = await User.countDocuments();
    const jobCount = await Job.countDocuments();
    const applicationCount = await Application.countDocuments();
    
    const seekers = await User.countDocuments({ role: 'seeker' });
    const employers = await User.countDocuments({ role: 'employer' });
    const activeJobs = await Job.countDocuments({ status: 'active' });
    
    res.json({
      users: {
        total: userCount,
        seekers,
        employers
      },
      jobs: {
        total: jobCount,
        active: activeJobs
      },
      applications: {
        total: applicationCount
      }
    });
  } catch (error) {
    console.error('Get stats error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

module.exports = {
  getAllUsers,
  getSystemStats
  // ... other functions
};