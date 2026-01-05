const mongoose = require('mongoose');

const spotSchema = new mongoose.Schema({
  location: { type: String, required: true },
  isAvailable: { type: Boolean, default: true },
});

module.exports = mongoose.model('ParkingSpot', spotSchema);
