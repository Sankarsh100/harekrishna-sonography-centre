const express = require('express');
const { Report } = require('../config/database');
const { asyncHandler, notFoundError } = require('../middleware/errorHandler');
const { authenticateToken, requireDoctor, requirePatientOrStaff } = require('../middleware/auth');

const router = express.Router();

// Get all reports
router.get('/', authenticateToken, asyncHandler(async (req, res) => {
  const { page = 1, limit = 20, patientId, status } = req.query;
  const where = {};

  if (req.user.role === 'patient') {
    // Patients can only see their own reports
    where.patientId = req.user.patientId;
  } else if (patientId) {
    where.patientId = patientId;
  }

  if (status) where.status = status;

  const { rows: reports, count } = await Report.findAndCountAll({
    where,
    limit: parseInt(limit),
    offset: (page - 1) * limit,
    order: [['createdAt', 'DESC']],
    include: ['patient', 'user', 'appointment']
  });

  res.json({
    success: true,
    data: { reports, total: count, page: parseInt(page), limit: parseInt(limit) }
  });
}));

// Get report by ID
router.get('/:id', authenticateToken, asyncHandler(async (req, res) => {
  const report = await Report.findByPk(req.params.id, {
    include: ['patient', 'user', 'appointment']
  });

  if (!report) {
    throw notFoundError('Report not found');
  }

  res.json({
    success: true,
    data: { report }
  });
}));

// Create new report (doctors only)
router.post('/', authenticateToken, requireDoctor, asyncHandler(async (req, res) => {
  const reportData = {
    ...req.body,
    userId: req.user.id
  };

  const report = await Report.create(reportData);
  await report.reload({ include: ['patient', 'user', 'appointment'] });

  res.status(201).json({
    success: true,
    message: 'Report created successfully',
    data: { report }
  });
}));

// Update report (doctors only, only if draft or preliminary)
router.put('/:id', authenticateToken, requireDoctor, asyncHandler(async (req, res) => {
  const report = await Report.findByPk(req.params.id);
  
  if (!report) {
    throw notFoundError('Report not found');
  }

  if (!report.canEdit()) {
    return res.status(400).json({
      success: false,
      message: 'Report cannot be edited in current status'
    });
  }

  await report.update(req.body);
  await report.reload({ include: ['patient', 'user', 'appointment'] });

  res.json({
    success: true,
    message: 'Report updated successfully',
    data: { report }
  });
}));

module.exports = router;
