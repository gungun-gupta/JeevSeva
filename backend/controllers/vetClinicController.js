import VetClinic from '../models/VetClinic.js';

// @desc    Get all vet clinics
// @route   GET /api/vets
export const getVetClinics = async (req, res) => {
  try {
    const clinics = await VetClinic.find({}).sort('-createdAt');
    res.json(clinics);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Add a vet clinic (admin only or verified users)
// @route   POST /api/vets
export const createVetClinic = async (req, res) => {
  try {
    const clinic = new VetClinic(req.body);
    const createdClinic = await clinic.save();
    res.status(201).json(createdClinic);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
