import mongoose from 'mongoose';

const adoptionPetSchema = new mongoose.Schema({
  lister: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }, // Rescue center or user
  name: { type: String, required: true },
  petType: { type: String, required: true, enum: ['Dog', 'Cat', 'Bird', 'Rabbit', 'Other'] },
  breed: { type: String },
  age: { type: String, required: true }, // e.g., "2 months", "1 year"
  gender: { type: String, enum: ['Male', 'Female'], required: true },
  vaccinated: { type: Boolean, default: false },
  image: { type: String, required: true },
  location: {
    city: { type: String, required: true },
    address: { type: String }
  },
  description: { type: String },
  adoptionStatus: { type: String, enum: ['Available', 'Pending', 'Adopted'], default: 'Available' },
}, { timestamps: true });

const AdoptionPet = mongoose.model('AdoptionPet', adoptionPetSchema);
export default AdoptionPet;
