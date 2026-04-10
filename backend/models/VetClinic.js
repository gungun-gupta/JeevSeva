import mongoose from 'mongoose';

const vetClinicSchema = new mongoose.Schema({
  name: { type: String, required: true },
  address: { type: String, required: true },
  city: { type: String, required: true },
  contactNumber: { type: String, required: true },
  openingHours: { type: String },
  location: {
    lat: { type: Number },
    lng: { type: Number }
  },
  serviceTags: [{ type: String }],
  emergencyAvailability: { type: Boolean, default: false },
}, { timestamps: true });

const VetClinic = mongoose.model('VetClinic', vetClinicSchema);
export default VetClinic;
