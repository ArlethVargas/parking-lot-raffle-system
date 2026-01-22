const Resident = require('../models/Resident');
const ParkingSpot = require('../models/ParkingSpot');
const Raffle = require('../models/Raffle');
const { shuffleArray } = require('../utils/randomizer');

const runRaffle = async () => {
  const residents = await Resident.find({ registeredForRaffle: true });
  let spots = await ParkingSpot.find();

  if (residents.length === 0 || spots.length === 0) {
    return { success: false, message: 'No residents or spots available' };
  }

  await ParkingSpot.updateMany({}, { $set: { isAvailable: true, assignedTo: null } });
  spots = await ParkingSpot.find();

  const shuffledResidents = shuffleArray([...residents]);
  const assignments = shuffledResidents
    .slice(0, spots.length)
    .map((resident, index) => ({
      residentId: resident._id,
      residentName: resident.name,
      spotId: spots[index]._id,
      spotLocation: spots[index].location,
      spotNumber: spots[index].spotNumber,
    }));

  await Promise.all(assignments.map(async (a) => {
    try {
      await ParkingSpot.findByIdAndUpdate(a.spotId, {
        assignedTo: a.residentId,
        isAvailable: false,
      });
    } catch (err) {
      console.error(`Failed to assign spot ${a.spotNumber}:`, err);
    }
  }));

  const raffle = await Raffle.create({ assignments });

  return {
    success: true,
    assignments,
    message: `Raffle completed. ${assignments.length} spots assigned.`,
    raffleId: raffle._id,
  };
};

module.exports = { runRaffle };
