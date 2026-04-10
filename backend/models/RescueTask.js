import mongoose from 'mongoose';

const rescueTaskSchema = new mongoose.Schema({
  report: { type: mongoose.Schema.Types.ObjectId, ref: 'PetReport', required: true },
  volunteer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  status: { type: String, enum: ['accepted', 'in progress', 'rescued', 'closed'], default: 'accepted' },
  activityLog: [{
    updateTime: { type: Date, default: Date.now },
    description: { type: String },
    updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
  }],
}, { timestamps: true });

const RescueTask = mongoose.model('RescueTask', rescueTaskSchema);
export default RescueTask;
