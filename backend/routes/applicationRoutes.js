const express = require('express');
const router = express.Router();
const {
  getApplications,
  getApplication,
  createApplication,
  updateApplication,
  updateStatus,
  deleteApplication,
  getStats,
  exportCSV
} = require('../controllers/applicationController');
const { protect } = require('../middleware/auth');
const { validateApplication } = require('../middleware/validate');

// All routes require authentication
router.use(protect);

// Special routes (must be before /:id routes)
router.get('/stats', getStats);
router.get('/export/csv', exportCSV);

// CRUD routes
router.route('/')
  .get(getApplications)
  .post(validateApplication, createApplication);

router.route('/:id')
  .get(getApplication)
  .put(validateApplication, updateApplication)
  .delete(deleteApplication);

router.patch('/:id/status', updateStatus);

module.exports = router;
