const express = require('express');
const router = express.Router();
const {
  getReminders,
  createReminder,
  updateReminder,
  deleteReminder,
  toggleComplete
} = require('../controllers/reminderController');
const { protect } = require('../middleware/auth');
const { validateReminder } = require('../middleware/validate');

// All routes require authentication
router.use(protect);

router.route('/')
  .get(getReminders)
  .post(validateReminder, createReminder);

router.route('/:id')
  .put(validateReminder, updateReminder)
  .delete(deleteReminder);

router.patch('/:id/complete', toggleComplete);

module.exports = router;
