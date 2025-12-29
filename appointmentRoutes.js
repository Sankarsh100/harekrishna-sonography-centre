const express = require('express');
const { body, query, validationResult } = require('express-validator');
const moment = require('moment');
const { Appointment, Patient, Service, User } = require('../config/database');
const { asyncHandler, validationError, notFoundError } = require('../middleware/errorHandler');
const { authenticateToken, requireStaff, optionalAuth } = require('../middleware/auth');

const router = express.Router();

// Get all appointments
router.get('/', authenticateToken, asyncHandler(async (req, res) => {
  const { page = 1, limit = 20, date, status, patientId } = req.query;
  const offset = (page - 1) * limit;
  const where = {};

  if (req.user.role === 'patient' && req.user.patientId) {
    where.patientId = req.user.patientId;
  } else if (patientId) {
    where.patientId = patientId;
  }

  if (date) where.appointmentDate = date;
  if (status) where.status = status;

  const { rows: appointments, count } = await Appointment.findAndCountAll({
    where,
    limit: parseInt(limit),
    offset,
    order: [['appointmentDate', 'ASC'], ['appointmentTime', 'ASC']],
    include: [
      { association: 'patient', attributes: ['id', 'firstName', 'lastName', 'phone'] },
      { association: 'service', attributes: ['id', 'name', 'duration', 'price'] }
    ]
  });

  res.json({
    success: true,
    data: { appointments, total: count, page: parseInt(page), limit: parseInt(limit) }
  });
}));

// Get appointment by ID
router.get('/:id', authenticateToken, asyncHandler(async (req, res) => {
  const appointment = await Appointment.findByPk(req.params.id, {
    include: ['patient', 'service', 'user']
  });

  if (!appointment) {
    throw notFoundError('Appointment not found');
  }

  res.json({
    success: true,
    data: { appointment }
  });
}));

// Create appointment
router.post('/', optionalAuth, [
  body('patientId').isUUID(),
  body('serviceId').isUUID(),
  body('appointmentDate').isISO8601(),
  body('appointmentTime').matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/),
], asyncHandler(async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    throw validationError(errors.array().map(error => error.msg).join(', '));
  }

  const { patientId, serviceId, appointmentDate, appointmentTime, symptoms, clinicalHistory } = req.body;

  // Check if patient exists
  const patient = await Patient.findByPk(patientId);
  if (!patient) {
    throw notFoundError('Patient not found');
  }

  // Check if service exists
  const service = await Service.findByPk(serviceId);
  if (!service) {
    throw notFoundError('Service not found');
  }

  // Check if time slot is available
  const existingAppointment = await Appointment.findOne({
    where: {
      appointmentDate,
      appointmentTime,
      status: { [require('sequelize').Op.ne]: 'cancelled' }
    }
  });

  if (existingAppointment) {
    throw validationError('Time slot is not available');
  }

  const appointment = await Appointment.create({
    userId: req.user?.id,
    patientId,
    serviceId,
    appointmentDate,
    appointmentTime,
    symptoms,
    clinicalHistory,
    fees: service.price,
    bookingType: req.user ? 'online' : 'walk-in'
  });

  await appointment.reload({ include: ['patient', 'service'] });

  res.status(201).json({
    success: true,
    message: 'Appointment booked successfully',
    data: { appointment }
  });
}));

// Update appointment
router.put('/:id', authenticateToken, requireStaff, asyncHandler(async (req, res) => {
  const appointment = await Appointment.findByPk(req.params.id);
  if (!appointment) {
    throw notFoundError('Appointment not found');
  }

  const allowedUpdates = ['status', 'appointmentDate', 'appointmentTime', 'notes', 'fees'];
  const updates = {};
  
  Object.keys(req.body).forEach(key => {
    if (allowedUpdates.includes(key)) {
      updates[key] = req.body[key];
    }
  });

  await appointment.update(updates);
  await appointment.reload({ include: ['patient', 'service'] });

  res.json({
    success: true,
    message: 'Appointment updated successfully',
    data: { appointment }
  });
}));

// Cancel appointment
router.delete('/:id', authenticateToken, asyncHandler(async (req, res) => {
  const appointment = await Appointment.findByPk(req.params.id);
  if (!appointment) {
    throw notFoundError('Appointment not found');
  }

  // Check if user can cancel
  const isOwner = appointment.userId === req.user.id;
  const isStaff = ['admin', 'doctor', 'receptionist'].includes(req.user.role);

  if (!isOwner && !isStaff) {
    throw validationError('You can only cancel your own appointments');
  }

  await appointment.update({
    status: 'cancelled',
    cancelledAt: new Date(),
    cancelledBy: req.user.id,
    cancellationReason: req.body.reason || 'Cancelled by user'
  });

  res.json({
    success: true,
    message: 'Appointment cancelled successfully'
  });
}));

module.exports = router;
