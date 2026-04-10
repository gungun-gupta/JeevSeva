import User from '../models/User.js';
import PetReport from '../models/PetReport.js';
import AdoptionPet from '../models/AdoptionPet.js';
import RescueCenter from '../models/RescueCenter.js';

// @desc    Get dashboard analytics
// @route   GET /api/admin/analytics
export const getAnalytics = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments({});
    const totalReports = await PetReport.countDocuments({});
    const totalAdoptions = await AdoptionPet.countDocuments({});
    const totalCenters = await RescueCenter.countDocuments({});

    const urgentCases = await PetReport.countDocuments({ urgencyLevel: 'Critical' });
    const pendingCases = await PetReport.countDocuments({ status: 'pending' });

    res.json({
      totalUsers,
      totalReports,
      totalAdoptions,
      totalCenters,
      urgentCases,
      pendingCases
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Verify rescue center
// @route   PUT /api/admin/verify-center/:id
export const verifyRescueCenter = async (req, res) => {
  try {
    const center = await RescueCenter.findById(req.params.id);
    if (center) {
      center.approved = true;
      const updatedCenter = await center.save();
      res.json(updatedCenter);
    } else {
      res.status(404).json({ message: 'Center not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
