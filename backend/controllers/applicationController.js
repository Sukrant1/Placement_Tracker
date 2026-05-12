const Application = require('../models/Application');

/**
 * @desc    Get all applications for current user (with search/filter)
 * @route   GET /api/applications
 * @access  Private
 */
const getApplications = async (req, res, next) => {
  try {
    const { status, company, search, sortBy, sortOrder, startDate, endDate } = req.query;

    // Build query
    const query = { user: req.user._id };

    // Filter by status
    if (status && status !== 'all') {
      query.status = status;
    }

    // Filter by company (partial match)
    if (company) {
      query.company = { $regex: company, $options: 'i' };
    }

    // Search across company and role
    if (search) {
      query.$or = [
        { company: { $regex: search, $options: 'i' } },
        { role: { $regex: search, $options: 'i' } },
        { notes: { $regex: search, $options: 'i' } }
      ];
    }

    // Date range filter
    if (startDate || endDate) {
      query.dateApplied = {};
      if (startDate) query.dateApplied.$gte = new Date(startDate);
      if (endDate) query.dateApplied.$lte = new Date(endDate);
    }

    // Sort
    const sort = {};
    if (sortBy) {
      sort[sortBy] = sortOrder === 'asc' ? 1 : -1;
    } else {
      sort.updatedAt = -1; // Default: newest first
    }

    const applications = await Application.find(query).sort(sort);

    res.json({
      success: true,
      count: applications.length,
      data: applications
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get single application
 * @route   GET /api/applications/:id
 * @access  Private
 */
const getApplication = async (req, res, next) => {
  try {
    const application = await Application.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Application not found'
      });
    }

    res.json({ success: true, data: application });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Create new application
 * @route   POST /api/applications
 * @access  Private
 */
const createApplication = async (req, res, next) => {
  try {
    req.body.user = req.user._id;

    // Set order to be the last in its status column
    const count = await Application.countDocuments({
      user: req.user._id,
      status: req.body.status || 'Applied'
    });
    req.body.order = count;

    const application = await Application.create(req.body);

    res.status(201).json({
      success: true,
      data: application
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update application
 * @route   PUT /api/applications/:id
 * @access  Private
 */
const updateApplication = async (req, res, next) => {
  try {
    let application = await Application.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Application not found'
      });
    }

    application = await Application.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    res.json({ success: true, data: application });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update application status (for Kanban drag-and-drop)
 * @route   PATCH /api/applications/:id/status
 * @access  Private
 */
const updateStatus = async (req, res, next) => {
  try {
    const { status, order } = req.body;

    const application = await Application.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Application not found'
      });
    }

    application.status = status;
    if (order !== undefined) application.order = order;
    await application.save();

    res.json({ success: true, data: application });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete application
 * @route   DELETE /api/applications/:id
 * @access  Private
 */
const deleteApplication = async (req, res, next) => {
  try {
    const application = await Application.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Application not found'
      });
    }

    await Application.findByIdAndDelete(req.params.id);

    res.json({ success: true, data: {} });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get dashboard statistics
 * @route   GET /api/applications/stats
 * @access  Private
 */
const getStats = async (req, res, next) => {
  try {
    const userId = req.user._id;

    // Aggregate status counts
    const statusCounts = await Application.aggregate([
      { $match: { user: userId } },
      { $group: { _id: '$status', count: { $sum: 1 } } }
    ]);

    // Build stats object
    const stats = {
      total: 0,
      Applied: 0,
      OA: 0,
      Interview: 0,
      Offer: 0,
      Rejected: 0
    };

    statusCounts.forEach(item => {
      stats[item._id] = item.count;
      stats.total += item.count;
    });

    // Calculate success rate
    stats.successRate = stats.total > 0
      ? ((stats.Offer / stats.total) * 100).toFixed(1)
      : 0;

    // Monthly application trend (last 6 months)
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

    const monthlyTrend = await Application.aggregate([
      {
        $match: {
          user: userId,
          dateApplied: { $gte: sixMonthsAgo }
        }
      },
      {
        $group: {
          _id: {
            year: { $year: '$dateApplied' },
            month: { $month: '$dateApplied' }
          },
          count: { $sum: 1 }
        }
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } }
    ]);

    // Recent applications
    const recentApplications = await Application.find({ user: userId })
      .sort({ createdAt: -1 })
      .limit(5);

    res.json({
      success: true,
      data: {
        stats,
        monthlyTrend,
        recentApplications
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Export applications as CSV
 * @route   GET /api/applications/export/csv
 * @access  Private
 */
const exportCSV = async (req, res, next) => {
  try {
    const applications = await Application.find({ user: req.user._id }).sort({ dateApplied: -1 });

    // Build CSV content
    const headers = ['Company', 'Role', 'Status', 'Date Applied', 'Location', 'Salary', 'Notes', 'Job URL'];
    const rows = applications.map(app => [
      `"${app.company}"`,
      `"${app.role}"`,
      app.status,
      new Date(app.dateApplied).toLocaleDateString(),
      `"${app.location || ''}"`,
      `"${app.salary || ''}"`,
      `"${(app.notes || '').replace(/"/g, '""')}"`,
      `"${app.jobUrl || ''}"`
    ]);

    const csv = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename=applications.csv');
    res.send(csv);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getApplications,
  getApplication,
  createApplication,
  updateApplication,
  updateStatus,
  deleteApplication,
  getStats,
  exportCSV
};
