const mongoose = require('mongoose');

/**
 * Reminder Schema
 * Stores interview reminders and deadlines per application
 */
const reminderSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  application: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Application',
    default: null
  },
  title: {
    type: String,
    required: [true, 'Reminder title is required'],
    trim: true,
    maxlength: [200, 'Title cannot exceed 200 characters']
  },
  description: {
    type: String,
    maxlength: [1000, 'Description cannot exceed 1000 characters'],
    default: ''
  },
  dueDate: {
    type: Date,
    required: [true, 'Due date is required']
  },
  type: {
    type: String,
    enum: ['interview', 'deadline', 'follow-up', 'other'],
    default: 'other'
  },
  isCompleted: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

reminderSchema.index({ user: 1, dueDate: 1 });

module.exports = mongoose.model('Reminder', reminderSchema);
