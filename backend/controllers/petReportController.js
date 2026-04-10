import PetReport from '../models/PetReport.js';

// @desc    Get all pet reports
// @route   GET /api/reports
export const getPetReports = async (req, res) => {
  try {
    const reports = await PetReport.find({}).populate('reporter', 'name email').sort('-createdAt');
    res.json(reports);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a pet report
// @route   POST /api/reports
export const createPetReport = async (req, res) => {
  try {
    const { petType, breed, color, ageEstimate, condition, gender, image, location, description, reporterContact, urgencyLevel } = req.body;
    
    const report = new PetReport({
      reporter: req.user._id,
      petType, breed, color, ageEstimate, condition, gender, image, location, description, reporterContact, urgencyLevel
    });

    const createdReport = await report.save();
    
    const io = req.app.get('socketio');
    if (io) {
      io.emit('newEmergency', createdReport);
    }

    res.status(201).json(createdReport);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single pet report
// @route   GET /api/reports/:id
export const getPetReportById = async (req, res) => {
  try {
    const report = await PetReport.findById(req.params.id).populate('reporter', 'name email');
    if (report) {
      res.json(report);
    } else {
      res.status(404).json({ message: 'Report not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
