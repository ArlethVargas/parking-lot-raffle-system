const mongoose = require('mongoose');

const raffleSchema = new mongoose.Schema({
  date: { type: Date, default: Date.now },
  assignments: [{
    residentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Resident' },
    residentName: String,
    spotId: { type: mongoose.Schema.Types.ObjectId, ref: 'ParkingSpot' },
    spotLocation: String,
    residentRegisteredAtRaffle: Boolean,
    spotNumber: String,
  }],
});

module.exports = mongoose.model('Raffle', raffleSchema);
