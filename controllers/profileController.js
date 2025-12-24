const User = require('../models/User');
const { uploadToR2, deleteFromR2 } = require('../utils/r2Upload');

// @desc    Upload profile picture
// @route   POST /api/profile/upload-picture
// @access  Private
exports.uploadProfilePicture = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'Please upload an image file'
      });
    }

    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // Delete old profile picture from R2 if exists
    if (user.profilePicture) {
      try {
        await deleteFromR2(user.profilePicture);
      } catch (error) {
        console.error('Error deleting old profile picture:', error);
        // Continue even if delete fails
      }
    }

    // Upload new profile picture to R2
    const imageUrl = await uploadToR2(
      req.file.buffer,
      req.file.originalname,
      req.file.mimetype,
      'profiles'
    );

    // Update user profile picture
    user.profilePicture = imageUrl;
    await user.save();

    res.status(200).json({
      success: true,
      message: 'Profile picture uploaded successfully',
      data: {
        profilePicture: imageUrl
      }
    });
  } catch (error) {
    console.error('Upload profile picture error:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Delete profile picture
// @route   DELETE /api/profile/delete-picture
// @access  Private
exports.deleteProfilePicture = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    if (!user.profilePicture) {
      return res.status(400).json({
        success: false,
        message: 'No profile picture to delete'
      });
    }

    // Delete from R2
    try {
      await deleteFromR2(user.profilePicture);
    } catch (error) {
      console.error('Error deleting profile picture:', error);
    }

    // Remove from user
    user.profilePicture = '';
    await user.save();

    res.status(200).json({
      success: true,
      message: 'Profile picture deleted successfully'
    });
  } catch (error) {
    console.error('Delete profile picture error:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

