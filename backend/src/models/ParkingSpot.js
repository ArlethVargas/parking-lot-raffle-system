const mongoose = require('mongoose');

const spotSchema = new mongoose.Schema({
  spotNumber: { type: String, required: true },
  location: { type: String, required: true },
  isAvailable: { type: Boolean, default: true },
  assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'Resident', default: null },
});

module.exports = mongoose.model('ParkingSpot', spotSchema);
