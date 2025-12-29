const express = require('express');
const { Appointment, Patient, Service, Report, User } = require('../config/database');
const { asyncHandler } = require('../middleware/errorHandler');
const { requireStaff } = require('../middleware/auth');
const { Op } = require('sequelize');
const moment = require('moment');

const router = express.Router();

// Dashboard statistics
router.get('/stats', requireStaff, asyncHandler(async (req, res) => {
  const today = moment().format('YYYY-MM-DD');
  const thisMonth = moment().format('YYYY-MM');
  const thisYear = moment().format('YYYY');

  // Today's appointments
  const todaysAppointments = await Appointment.count({
    where: {
      appointmentDate: today,
      status: { [Op.ne]: 'cancelled' }
    }
  });

  // This month's appointments
  const monthlyAppointments = await Appointment.count({
    where: {
      appointmentDate: {
        [Op.like]: `${thisMonth}%`
      },
      status: { [Op.ne]: 'cancelled' }
    }
  });

  // Total patients
  const totalPatients = await Patient.count({
    where: { isActive: true }
  });

  // New patients this month
  const newPatients = await Patient.count({
    where: {
      createdAt: {
        [Op.gte]: moment().startOf('month').toDate()
      },
      isActive: true
    }
  });

  // Pending reports
  const pendingReports = await Report.count({
    where: {
      status: { [Op.in]: ['draft', 'preliminary'] }
    }
  });

  // Revenue this month
  const monthlyRevenue = await Appointment.sum('fees', {
    where: {
      appointmentDate: {
        [Op.like]: `${thisMonth}%`
      },
      status: 'completed',
      paymentStatus: 'paid'
    }
  });

  res.json({
    success: true,
    data: {
      todaysAppointments,
      monthlyAppointments,
      totalPatients,
      newPatients,
      pendingReports,
      monthlyRevenue: monthlyRevenue || 0
    }
  });
}));

// Recent appointments
router.get('/recent-appointments', requireStaff, asyncHandler(async (req, res) => {
  const appointments = await Appointment.findAll({
    limit: 10,
    order: [['createdAt', 'DESC']],
    include: [
      { association: 'patient', attributes: ['id', 'firstName', 'lastName', 'phone'] },
      { association: 'service', attributes: ['id', 'name'] }
    ]
  });

  res.json({
    success: true,
    data: { appointments }
  });
}));

// Today's schedule
router.get('/todays-schedule', requireStaff, asyncHandler(async (req, res) => {
  const today = moment().format('YYYY-MM-DD');
  
  const appointments = await Appointment.findAll({
    where: {
      appointmentDate: today,
      status: { [Op.ne]: 'cancelled' }
    },
    order: [['appointmentTime', 'ASC']],
    include: [
      { association: 'patient', attributes: ['id', 'firstName', 'lastName', 'phone'] },
      { association: 'service', attributes: ['id', 'name', 'duration'] }
    ]
  });

  res.json({
    success: true,
    data: { appointments }
  });
}));

module.exports = router;
