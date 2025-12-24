const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const { createAdminAgent } = require('../controllers/userController');

// All routes require superadmin access
router.use(protect);
router.use(authorize('superadmin'));

// Create admin or agent
router.post('/create-user', createAdminAgent);

module.exports = router;

