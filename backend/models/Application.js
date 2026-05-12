const mongoose = require('mongoose');

/**
 * Application Schema
 * Stores job application data for each user
 */
const applicationSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  company: {
    type: String,
    required: [true, 'Company name is required'],
    trim: true,
    maxlength: [100, 'Company name cannot exceed 100 characters']
  },
  role: {
    type: String,
    required: [true, 'Role/position is required'],
    trim: true,
    maxlength: [100, 'Role cannot exceed 100 characters']
  },
  status: {
    type: String,
    enum: ['Applied', 'OA', 'Interview', 'Offer', 'Rejected'],
    default: 'Applied'
  },
  dateApplied: {
    type: Date,
    default: Date.now
  },
  notes: {
    type: String,
    maxlength: [5000, 'Notes cannot exceed 5000 characters'],
    default: ''
  },
  salary: {
    type: String,
    trim: true,
    default: ''
  },
  location: {
    type: String,
    trim: true,
    default: ''
  },
  jobUrl: {
    type: String,
    trim: true,
    default: ''
  },
  order: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

// Compound index for efficient queries
applicationSchema.index({ user: 1, status: 1 });
applicationSchema.index({ user: 1, company: 1 });

module.exports = mongoose.model('Application', applicationSchema);
