const Reminder = require('../models/Reminder');

/**
 * @desc    Get all reminders for current user
 * @route   GET /api/reminders
 * @access  Private
 */
const getReminders = async (req, res, next) => {
  try {
    const reminders = await Reminder.find({ user: req.user._id })
      .populate('application', 'company role')
      .sort({ dueDate: 1 });

    res.json({ success: true, count: reminders.length, data: reminders });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Create new reminder
 * @route   POST /api/reminders
 * @access  Private
 */
const createReminder = async (req, res, next) => {
  try {
    req.body.user = req.user._id;
    const reminder = await Reminder.create(req.body);
    
    // Populate application details before returning
    await reminder.populate('application', 'company role');

    res.status(201).json({ success: true, data: reminder });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update reminder
 * @route   PUT /api/reminders/:id
 * @access  Private
 */
const updateReminder = async (req, res, next) => {
  try {
    let reminder = await Reminder.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!reminder) {
      return res.status(404).json({
        success: false,
        message: 'Reminder not found'
      });
    }

    reminder = await Reminder.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    }).populate('application', 'company role');

    res.json({ success: true, data: reminder });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete reminder
 * @route   DELETE /api/reminders/:id
 * @access  Private
 */
const deleteReminder = async (req, res, next) => {
  try {
    const reminder = await Reminder.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!reminder) {
      return res.status(404).json({
        success: false,
        message: 'Reminder not found'
      });
    }

    await Reminder.findByIdAndDelete(req.params.id);

    res.json({ success: true, data: {} });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Toggle reminder completion
 * @route   PATCH /api/reminders/:id/complete
 * @access  Private
 */
const toggleComplete = async (req, res, next) => {
  try {
    const reminder = await Reminder.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!reminder) {
      return res.status(404).json({
        success: false,
        message: 'Reminder not found'
      });
    }

    reminder.isCompleted = !reminder.isCompleted;
    await reminder.save();
    await reminder.populate('application', 'company role');

    res.json({ success: true, data: reminder });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getReminders,
  createReminder,
  updateReminder,
  deleteReminder,
  toggleComplete
};
