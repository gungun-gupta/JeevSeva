import mongoose from 'mongoose';

const rescueCenterSchema = new mongoose.Schema({
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  name: { type: String, required: true },
  address: { type: String, required: true },
  city: { type: String, required: true },
  contactNumber: { type: String, required: true },
  email: { type: String },
  openingHours: { type: String, default: '24/7' },
  location: {
    lat: { type: Number },
    lng: { type: Number }
  },
  serviceTags: [{ type: String }], // 'Ambulance', 'Surgery', 'Shelter'
  emergencyAvailability: { type: Boolean, default: true },
  approved: { type: Boolean, default: false }, // Verified by admin
  images: [{ type: String }],
}, { timestamps: true });

const RescueCenter = mongoose.model('RescueCenter', rescueCenterSchema);
export default RescueCenter;
