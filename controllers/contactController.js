const ContactRequest = require('../models/ContactRequest');

// @desc    Get all contact requests
// @route   GET /api/contact
// @access  Private (Agent/Admin)
exports.getContactRequests = async (req, res) => {
  try {
    const { status, propertyId } = req.query;

    let query = {};
    if (status) query.status = status;
    if (propertyId) query.property = propertyId;

    const contactRequests = await ContactRequest.find(query)
      .populate('property', 'title type price location')
      .populate('user', 'name email')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: contactRequests.length,
      data: contactRequests
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get single contact request
// @route   GET /api/contact/:id
// @access  Private (Agent/Admin)
exports.getContactRequest = async (req, res) => {
  try {
    const contactRequest = await ContactRequest.findById(req.params.id)
      .populate('property')
      .populate('user', 'name email');

    if (!contactRequest) {
      return res.status(404).json({
        success: false,
        message: 'Contact request not found'
      });
    }

    res.status(200).json({
      success: true,
      data: contactRequest
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Create contact request
// @route   POST /api/contact
// @access  Public
exports.createContactRequest = async (req, res) => {
  try {
    const { propertyId, name, email, phone, message } = req.body;

    const contactRequest = await ContactRequest.create({
      property: propertyId,
      user: req.user ? req.user.id : null,
      name,
      email,
      phone,
      message
    });

    const populatedRequest = await ContactRequest.findById(contactRequest._id)
      .populate('property', 'title type price');

    res.status(201).json({
      success: true,
      data: populatedRequest
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Update contact request status
// @route   PUT /api/contact/:id
// @access  Private (Agent/Admin)
exports.updateContactStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!['pending', 'contacted', 'closed'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid status value'
      });
    }

    const contactRequest = await ContactRequest.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );

    if (!contactRequest) {
      return res.status(404).json({
        success: false,
        message: 'Contact request not found'
      });
    }

    res.status(200).json({
      success: true,
      data: contactRequest
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get contact request statistics
// @route   GET /api/contact/stats
// @access  Private (Agent/Admin)
exports.getStats = async (req, res) => {
  try {
    const totalInquiries = await ContactRequest.countDocuments();
    const pendingInquiries = await ContactRequest.countDocuments({ status: 'pending' });
    const contactedInquiries = await ContactRequest.countDocuments({ status: 'contacted' });
    const closedInquiries = await ContactRequest.countDocuments({ status: 'closed' });

    res.status(200).json({
      success: true,
      data: {
        totalInquiries,
        pendingInquiries,
        contactedInquiries,
        closedInquiries
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

