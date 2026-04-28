const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema({
  id: {
    type: String,
    unique: true
  },
  jobId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Job',
    required: true
  },
  seekerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  seekerName: String,
  coverLetter: String,
  status: {
    type: String,
    enum: ['pending', 'shortlisted', 'rejected', 'accepted'],
    default: 'pending'
  },
  appliedAt: {
    type: Date,
    default: Date.now
  },
  skills: [String]
});

// Generate custom ID before saving
applicationSchema.pre('save', async function(next) {
  if (!this.id) {
    const count = await mongoose.model('Application').countDocuments();
    this.id = `APP-${String(count + 1).padStart(3, '0')}`;
  }
  next();
});

module.exports = mongoose.model('Application', applicationSchema);