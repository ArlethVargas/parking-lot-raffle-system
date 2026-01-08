const Resident = require('../models/Resident');
const ParkingSpot = require('../models/ParkingSpot');
const { shuffleArray } = require('../utils/randomizer');

const runRaffle = async () => {
  const residents = await Resident.find();
  const spots = await ParkingSpot.find({ isAvailable: true });

  if (residents.length === 0) {
    return { success: false, message: 'No residents registered' };
  }

  if (spots.length === 0) {
    return { success: false, message: 'No available parking spots' };
  }

  const shuffledResidents = shuffleArray([...residents]);

  const assignments = shuffledResidents
    .slice(0, spots.length)
    .map((resident, index) => ({
      residentId: resident._id, // 🔥 FIX
      residentName: resident.name,
      spotId: spots[index]._id,
      spotLocation: spots[index].location,
    }));

  return {
    success: true,
    assignments,
    message: `Raffle completed. ${assignments.length} spots assigned.`,
  };
};

module.exports = { runRaffle };
