const Property = require('../models/Property');
const { uploadMultipleToR2, deleteMultipleFromR2 } = require('../utils/r2Upload');

// @desc    Get all properties
// @route   GET /api/properties
// @access  Public
exports.getProperties = async (req, res) => {
  try {
    const { 
      type, 
      status, 
      minPrice, 
      maxPrice, 
      bedrooms, 
      bathrooms, 
      city, 
      state,
      location,
      minArea,
      maxArea,
      search,
      page = 1,
      limit = 10
    } = req.query;

    // Build query
    let query = {};

    if (type) query.type = type;
    if (status) query.status = status;
    if (city) query['location.city'] = new RegExp(city, 'i');
    if (state) query['location.state'] = new RegExp(state, 'i');
    
    // Handle generic location search (searches in city, state, or address)
    if (location && !city && !state) {
      const locationRegex = new RegExp(location, 'i');
      query.$and = query.$and || [];
      query.$and.push({
        $or: [
          { 'location.city': locationRegex },
          { 'location.state': locationRegex },
          { 'location.address': locationRegex },
          { 'location.zipCode': locationRegex }
        ]
      });
    }
    
    if (bedrooms) query.bedrooms = { $gte: parseInt(bedrooms) };
    if (bathrooms) query.bathrooms = { $gte: parseFloat(bathrooms) };
    
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = parseInt(minPrice);
      if (maxPrice) query.price.$lte = parseInt(maxPrice);
    }

    // Handle area/square footage filtering
    if (minArea || maxArea) {
      query.area = {};
      if (minArea) query.area.$gte = parseInt(minArea);
      if (maxArea) query.area.$lte = parseInt(maxArea);
    }

    if (search) {
      query.$and = query.$and || [];
      query.$and.push({
        $or: [
          { title: new RegExp(search, 'i') },
          { description: new RegExp(search, 'i') },
          { 'location.city': new RegExp(search, 'i') },
          { 'location.address': new RegExp(search, 'i') }
        ]
      });
    }

    // Execute query with pagination
    const skip = (page - 1) * limit;
    const properties = await Property.find(query)
      .populate('agent', 'name email phone profilePicture')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    // Get total count for pagination
    const total = await Property.countDocuments(query);

    res.status(200).json({
      success: true,
      count: properties.length,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / limit),
      data: properties
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get single property
// @route   GET /api/properties/:id
// @access  Public
exports.getProperty = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id)
      .populate('agent', 'name email phone profilePicture');

    if (!property) {
      return res.status(404).json({
        success: false,
        message: 'Property not found'
      });
    }

    // Increment views
    property.views += 1;
    await property.save();

    res.status(200).json({
      success: true,
      data: property
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Create new property
// @route   POST /api/properties
// @access  Private (Agent/Admin)
exports.createProperty = async (req, res) => {
  try {
    // Add agent to req.body
    req.body.agent = req.user.id;

    const property = await Property.create(req.body);

    res.status(201).json({
      success: true,
      data: property
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Update property
// @route   PUT /api/properties/:id
// @access  Private (Agent/Admin)
exports.updateProperty = async (req, res) => {
  try {
    let property = await Property.findById(req.params.id);

    if (!property) {
      return res.status(404).json({
        success: false,
        message: 'Property not found'
      });
    }

    // Make sure user is property owner or admin or superadmin
    if (property.agent.toString() !== req.user.id && req.user.role !== 'admin' && req.user.role !== 'superadmin') {
      return res.status(401).json({
        success: false,
        message: 'Not authorized to update this property'
      });
    }

    property = await Property.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    res.status(200).json({
      success: true,
      data: property
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Delete property
// @route   DELETE /api/properties/:id
// @access  Private (Admin/SuperAdmin)
exports.deleteProperty = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);

    if (!property) {
      return res.status(404).json({
        success: false,
        message: 'Property not found'
      });
    }

    // Delete images from Cloudflare R2 if they exist
    if (property.images && property.images.length > 0) {
      try {
        await deleteMultipleFromR2(property.images);
      } catch (error) {
        console.error('Error deleting images from R2:', error);
        // Continue with property deletion even if image deletion fails
      }
    }

    await property.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Property and associated images deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Upload property images
// @route   POST /api/properties/:id/images
// @access  Private (Agent/Admin)
exports.uploadImages = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);

    if (!property) {
      return res.status(404).json({
        success: false,
        message: 'Property not found'
      });
    }

    // Make sure user is property owner or admin or superadmin
    if (property.agent.toString() !== req.user.id && req.user.role !== 'admin' && req.user.role !== 'superadmin') {
      return res.status(401).json({
        success: false,
        message: 'Not authorized to update this property'
      });
    }

    if (!req.files || req.files.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Please upload at least one image'
      });
    }

    // Upload images to Cloudflare R2
    const imageUrls = await uploadMultipleToR2(req.files, 'properties');
    
    // Add image URLs to property
    property.images.push(...imageUrls);
    await property.save();

    res.status(200).json({
      success: true,
      message: `${imageUrls.length} image(s) uploaded successfully`,
      data: property
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get property statistics
// @route   GET /api/properties/stats
// @access  Private (Agent/Admin)
exports.getStats = async (req, res) => {
  try {
    const totalProperties = await Property.countDocuments();
    const availableProperties = await Property.countDocuments({ status: 'available' });
    const soldProperties = await Property.countDocuments({ status: 'sold' });
    const rentedProperties = await Property.countDocuments({ status: 'rented' });

    res.status(200).json({
      success: true,
      data: {
        totalProperties,
        availableProperties,
        soldProperties,
        rentedProperties
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

