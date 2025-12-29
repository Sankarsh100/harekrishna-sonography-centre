const express = require('express');
const { body, validationResult } = require('express-validator');
const { Patient } = require('../config/database');
const { asyncHandler, validationError, notFoundError } = require('../middleware/errorHandler');
const { authenticateToken, requireStaff } = require('../middleware/auth');

const router = express.Router();

// Get all patients (staff only)
router.get('/', authenticateToken, requireStaff, asyncHandler(async (req, res) => {
  const { page = 1, limit = 20, search } = req.query;
  const offset = (page - 1) * limit;

  let patients;
  if (search) {
    patients = await Patient.searchPatients(search);
  } else {
    const { rows, count } = await Patient.findAndCountAll({
      where: { isActive: true },
      limit: parseInt(limit),
      offset,
      order: [['lastName', 'ASC'], ['firstName', 'ASC']]
    });
    patients = { rows, count };
  }

  res.json({
    success: true,
    data: {
      patients: patients.rows || patients,
      total: patients.count || patients.length,
      page: parseInt(page),
      limit: parseInt(limit)
    }
  });
}));

// Get patient by ID
router.get('/:id', authenticateToken, asyncHandler(async (req, res) => {
  const patient = await Patient.findByPk(req.params.id, {
    include: ['appointments', 'reports']
  });

  if (!patient) {
    throw notFoundError('Patient not found');
  }

  res.json({
    success: true,
    data: { patient }
  });
}));

// Create new patient
router.post('/', authenticateToken, requireStaff, [
  body('firstName').trim().isLength({ min: 2, max: 50 }),
  body('lastName').trim().isLength({ min: 2, max: 50 }),
  body('phone').isMobilePhone('en-IN'),
  body('dateOfBirth').isISO8601(),
  body('gender').isIn(['male', 'female', 'other']),
  body('address').trim().isLength({ min: 5, max: 500 }),
  body('city').trim().isLength({ min: 2, max: 50 }),
  body('state').trim().isLength({ min: 2, max: 50 }),
  body('pincode').isNumeric().isLength({ min: 6, max: 6 })
], asyncHandler(async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    throw validationError(errors.array().map(error => error.msg).join(', '));
  }

  const patient = await Patient.create(req.body);

  res.status(201).json({
    success: true,
    message: 'Patient created successfully',
    data: { patient }
  });
}));

// Update patient
router.put('/:id', authenticateToken, requireStaff, asyncHandler(async (req, res) => {
  const patient = await Patient.findByPk(req.params.id);
  if (!patient) {
    throw notFoundError('Patient not found');
  }

  const allowedUpdates = [
    'firstName', 'lastName', 'email', 'phone', 'alternatePhone',
    'address', 'city', 'state', 'pincode', 'bloodGroup', 'maritalStatus',
    'occupation', 'emergencyContactName', 'emergencyContactPhone',
    'emergencyContactRelation', 'medicalHistory', 'allergies',
    'currentMedications', 'insuranceProvider', 'insuranceNumber', 'notes'
  ];

  const updates = {};
  Object.keys(req.body).forEach(key => {
    if (allowedUpdates.includes(key)) {
      updates[key] = req.body[key];
    }
  });

  await patient.update(updates);

  res.json({
    success: true,
    message: 'Patient updated successfully',
    data: { patient }
  });
}));

module.exports = router;
