const express = require('express');
const router = express.Router();
const {
  getProperties,
  getProperty,
  createProperty,
  updateProperty,
  deleteProperty,
  uploadImages,
  getStats
} = require('../controllers/propertyController');
const { protect, authorize } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.get('/stats', protect, authorize('agent', 'admin'), getStats);
router.get('/', getProperties);
router.get('/:id', getProperty);
router.post('/', protect, authorize('agent', 'admin'), createProperty);
router.put('/:id', protect, authorize('agent', 'admin'), updateProperty);
router.delete('/:id', protect, authorize('admin'), deleteProperty);
router.post('/:id/images', protect, authorize('agent', 'admin'), upload.array('images', 10), uploadImages);

module.exports = router;

