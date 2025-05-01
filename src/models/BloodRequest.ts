import mongoose, { Schema, model, models } from 'mongoose';

const bloodRequestSchema = new Schema({
  patientName: { type: String, required: true },
  bloodType: { type: String, required: true },
  units: { type: Number, required: true },
  neededDate: { type: String, required: true },
  location: { type: String, required: true },
  notes: { type: String },
  requestedBy: { type: String, required: true },
  status: {
    type: String,
    enum: ['pending', 'donated', 'received'],
    default: 'pending'
  },
  donatedBy: { type: String }, // 👈 سجل المتبرع
  createdAt: { type: Date, default: Date.now },
});


export const BloodRequest = models.BloodRequest || model('BloodRequest', bloodRequestSchema);
