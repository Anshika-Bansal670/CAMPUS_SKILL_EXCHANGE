const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    required: function() {
      return !this.googleId; // Password not required for Google OAuth users
    }
  },role: {
  type: String,
  enum: ['student', 'mentor', 'admin'],
  default: 'student'
},
  profilePic: {
    type: String,
    default: null
  },
  googleId: {
    type: String,
    sparse: true
  },
  // Seeker specific fields
  university: {
    type: String,
    default: ''
  },
  year: {
    type: String,
    default: ''
  },
  skills: [{
    type: String
  }],
  resumeText: {
    type: String,
    default: ''
  },
  // Employer specific fields
  company: {
    type: String,
    default: ''
  },
  position: {
    type: String,
    default: ''
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  
  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Compare password method
userSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model('User', userSchema);