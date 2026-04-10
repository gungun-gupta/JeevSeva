import mongoose from 'mongoose';

const petReportSchema = new mongoose.Schema({
  reporter: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  petType: { type: String, required: true, enum: ['Dog', 'Cat', 'Cow', 'Bird', 'Other'] },
  breed: { type: String },
  color: { type: String },
  ageEstimate: { type: String },
  condition: { 
    type: String, 
    required: true, 
    enum: ['injured', 'lost', 'abandoned', 'found', 'urgent'] 
  },
  gender: { type: String, enum: ['Male', 'Female', 'Unknown'], default: 'Unknown' },
  image: { type: String, required: true },
  location: {
    address: { type: String, required: true },
    city: { type: String, required: true },
    lat: { type: Number },
    lng: { type: Number }
  },
  description: { type: String, required: true },
  reporterContact: { type: String, required: true },
  urgencyLevel: { type: String, enum: ['Low', 'Medium', 'High', 'Critical'], default: 'Medium' },
  status: { type: String, enum: ['pending', 'accepted', 'in progress', 'rescued', 'closed'], default: 'pending' },
}, { timestamps: true });

const PetReport = mongoose.model('PetReport', petReportSchema);
export default PetReport;
