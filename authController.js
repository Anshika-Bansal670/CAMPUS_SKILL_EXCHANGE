const User = require('../models/User');
const jwt = require('jsonwebtoken');

// Generate JWT Token
const generateToken = (userId) => {
  return jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: '7d' });
};

// POST /api/auth/signup
const signup = async (req, res) => {
  try {
    const { name, email, password, role, university, year, company, position } = req.body;
    
    // Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: 'Email already registered' });
    }
    
    // Create user data object
    const userData = {
      name,
      email,
      password,
      role: role || 'seeker',
      profilePic: req.file ? `/uploads/${req.file.filename}` : null
    };
    
    // Add role-specific fields
    if (role === 'seeker') {
      userData.university = university || '';
      userData.year = year || '';
    } else if (role === 'employer') {
      userData.company = company || '';
      userData.position = position || '';
    }
    
    // Create user
    const user = await User.create(userData);
    
    // Generate token
    const token = generateToken(user._id);
    
    // Return user without password
    const userResponse = user.toObject();
    delete userResponse.password;
    
    res.status(201).json({
      message: 'User created successfully',
      token,
      user: userResponse
    });
  } catch (error) {
    console.error('Signup error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// POST /api/auth/login
const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    
    // Find user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    
    // Check password
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    
    // Generate token
    const token = generateToken(user._id);
    
    // Return user without password
    const userResponse = user.toObject();
    delete userResponse.password;
    
    res.json({
      message: 'Login successful',
      token,
      user: userResponse
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// GET /api/auth/google
const googleAuth = (req, res) => {
  // This is handled by passport
};

// GET /api/auth/google/callback
const googleCallback = (req, res) => {
  // Generate token
  const token = generateToken(req.user._id);
  
  // Redirect to frontend with token
  res.redirect(`http://localhost:3000/auth-success?token=${token}&userId=${req.user._id}`);
};

// GET /api/auth/me
const getCurrentUser = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('-password');
    res.json({ user });
  } catch (error) {
    console.error('Get current user error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// PUT /api/auth/profile/upload
const uploadProfilePic = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }
    
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { profilePic: `/uploads/${req.file.filename}` },
      { new: true }
    ).select('-password');
    
    res.json({
      message: 'Profile picture updated',
      user
    });
  } catch (error) {
    console.error('Upload profile pic error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

module.exports = {
  signup,
  login,
  googleAuth,
  googleCallback,
  getCurrentUser,
  uploadProfilePic
};