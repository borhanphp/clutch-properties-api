const express = require('express');
const router = express.Router();
const { uploadProfilePicture, deleteProfilePicture } = require('../controllers/profileController');
const { protect } = require('../middleware/auth');
const upload = require('../middleware/upload');

// All routes require authentication
router.use(protect);

router.post('/upload-picture', upload.single('profilePicture'), uploadProfilePicture);
router.delete('/delete-picture', deleteProfilePicture);

module.exports = router;

