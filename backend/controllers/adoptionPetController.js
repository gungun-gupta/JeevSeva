import AdoptionPet from '../models/AdoptionPet.js';

// @desc    Get all adoption pets
// @route   GET /api/adoptions
export const getAdoptionPets = async (req, res) => {
  try {
    const pets = await AdoptionPet.find({ adoptionStatus: 'Available' }).populate('lister', 'name email city').sort('-createdAt');
    res.json(pets);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create an adoption listing
// @route   POST /api/adoptions
export const createAdoptionPet = async (req, res) => {
  try {
    const { name, petType, breed, age, gender, vaccinated, image, location, description } = req.body;
    
    const pet = new AdoptionPet({
      lister: req.user._id,
      name, petType, breed, age, gender, vaccinated, image, location, description
    });

    const createdPet = await pet.save();
    res.status(201).json(createdPet);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single adoption pet
// @route   GET /api/adoptions/:id
export const getAdoptionPetById = async (req, res) => {
  try {
    const pet = await AdoptionPet.findById(req.params.id).populate('lister', 'name email contactNumber');
    if (pet) {
      res.json(pet);
    } else {
      res.status(404).json({ message: 'Pet not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
