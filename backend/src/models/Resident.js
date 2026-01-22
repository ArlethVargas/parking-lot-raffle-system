const mongoose = require('mongoose');

const residentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  unit: { type: String },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  registeredAt: { type: Date, default: Date.now },
  registeredForRaffle: { type: Boolean, default: false },
});

residentSchema.virtual('assignedSpot', {
  ref: 'ParkingSpot',
  localField: '_id',
  foreignField: 'assignedTo',
  justOne: true,
});

residentSchema.set('toObject', { virtuals: true });
residentSchema.set('toJSON', { virtuals: true });

module.exports = mongoose.model('Resident', residentSchema);
