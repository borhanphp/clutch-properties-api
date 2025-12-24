const express = require('express');
const router = express.Router();
const {
  getContactRequests,
  getContactRequest,
  createContactRequest,
  updateContactStatus,
  getStats
} = require('../controllers/contactController');
const { protect, authorize } = require('../middleware/auth');

// Optional auth for create (can be public or authenticated)
const optionalAuth = (req, res, next) => {
  if (req.headers.authorization) {
    return protect(req, res, next);
  }
  next();
};

router.get('/stats', protect, authorize('agent', 'admin'), getStats);
router.get('/', protect, authorize('agent', 'admin'), getContactRequests);
router.get('/:id', protect, authorize('agent', 'admin'), getContactRequest);
router.post('/', optionalAuth, createContactRequest);
router.put('/:id', protect, authorize('agent', 'admin'), updateContactStatus);

module.exports = router;

