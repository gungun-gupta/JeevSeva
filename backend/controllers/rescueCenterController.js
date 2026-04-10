import RescueCenter from '../models/RescueCenter.js';

// @desc    Get all rescue centers
// @route   GET /api/centers
export const getRescueCenters = async (req, res) => {
  try {
    const centers = await RescueCenter.find({ approved: true }).populate('owner', 'name email').sort('-createdAt');
    res.json(centers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Register a rescue center
// @route   POST /api/centers
export const createRescueCenter = async (req, res) => {
  try {
    const { name, address, city, contactNumber, email, openingHours, location, serviceTags, emergencyAvailability, images } = req.body;
    
    const center = new RescueCenter({
      owner: req.user._id,
      name, address, city, contactNumber, email, openingHours, location, serviceTags, emergencyAvailability, images
    });

    const createdCenter = await center.save();
    res.status(201).json(createdCenter);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single rescue center
// @route   GET /api/centers/:id
export const getRescueCenterById = async (req, res) => {
  try {
    const center = await RescueCenter.findById(req.params.id);
    if (center) {
      res.json(center);
    } else {
      res.status(404).json({ message: 'Center not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
