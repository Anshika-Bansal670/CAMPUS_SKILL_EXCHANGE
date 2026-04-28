const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
  id: {
    type: String,
    unique: true
  },
  title: {
    type: String,
    required: true
  },
  company: {
    type: String,
    required: true
  },
  employerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  description: {
    type: String,
    required: true
  },
  requirements: [String],
  skills: [String],
  location: String,
  type: {
    type: String,
    enum: ['internship', 'fulltime', 'parttime', 'contract'],
    required: true
  },
  duration: String,
  stipend: String,
  postedAt: {
    type: Date,
    default: Date.now
  },
  deadline: Date,
  status: {
    type: String,
    enum: ['active', 'closed'],
    default: 'active'
  }
});

// Generate custom ID before saving
jobSchema.pre('save', async function(next) {
  if (!this.id) {
    const count = await mongoose.model('Job').countDocuments();
    this.id = `JOB-${String(count + 1).padStart(3, '0')}`;
  }
  next();
});

module.exports = mongoose.model('Job', jobSchema);