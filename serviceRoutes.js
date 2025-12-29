const express = require('express');
const { Service } = require('../config/database');
const { asyncHandler } = require('../middleware/errorHandler');
const { authenticateToken, requireStaff, optionalAuth } = require('../middleware/auth');

const router = express.Router();

// Get all services (public route)
router.get('/', optionalAuth, asyncHandler(async (req, res) => {
  const { category, active = true } = req.query;
  const where = {};

  if (category) where.category = category;
  if (active === 'true') where.isActive = true;

  const services = await Service.findAll({
    where,
    order: [['category', 'ASC'], ['sortOrder', 'ASC'], ['name', 'ASC']]
  });

  res.json({
    success: true,
    data: { services }
  });
}));

// Get service by ID
router.get('/:id', optionalAuth, asyncHandler(async (req, res) => {
  const service = await Service.findByPk(req.params.id);

  if (!service || !service.isActive) {
    return res.status(404).json({
      success: false,
      message: 'Service not found'
    });
  }

  res.json({
    success: true,
    data: { service }
  });
}));

// Get services by category
router.get('/category/:category', optionalAuth, asyncHandler(async (req, res) => {
  const { category } = req.params;
  const services = await Service.findByCategory(category);

  res.json({
    success: true,
    data: { services }
  });
}));

// Get popular services
router.get('/popular/list', optionalAuth, asyncHandler(async (req, res) => {
  const { limit = 10 } = req.query;
  const services = await Service.findPopularServices(parseInt(limit));

  res.json({
    success: true,
    data: { services }
  });
}));

// Search services
router.get('/search/:term', optionalAuth, asyncHandler(async (req, res) => {
  const { term } = req.params;
  const services = await Service.searchServices(term);

  res.json({
    success: true,
    data: { services }
  });
}));

// Admin routes - require authentication and staff role
// Create service
router.post('/', authenticateToken, requireStaff, asyncHandler(async (req, res) => {
  const service = await Service.create(req.body);

  res.status(201).json({
    success: true,
    message: 'Service created successfully',
    data: { service }
  });
}));

// Update service
router.put('/:id', authenticateToken, requireStaff, asyncHandler(async (req, res) => {
  const service = await Service.findByPk(req.params.id);
  
  if (!service) {
    return res.status(404).json({
      success: false,
      message: 'Service not found'
    });
  }

  await service.update(req.body);

  res.json({
    success: true,
    message: 'Service updated successfully',
    data: { service }
  });
}));

// Delete service (soft delete)
router.delete('/:id', authenticateToken, requireStaff, asyncHandler(async (req, res) => {
  const service = await Service.findByPk(req.params.id);
  
  if (!service) {
    return res.status(404).json({
      success: false,
      message: 'Service not found'
    });
  }

  await service.update({ isActive: false });

  res.json({
    success: true,
    message: 'Service deleted successfully'
  });
}));

module.exports = router;
