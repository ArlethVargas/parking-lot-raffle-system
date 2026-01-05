const Resident = require('../models/Resident');
const ParkingSpot = require('../models/ParkingSpot');

const { shuffleArray } = require('../utils/randomizer');

const runRaffle = async () => {
  try {
    const residents = await Resident.find();
    const spots = await ParkingSpot.find();

    if (!Array.isArray(residents) || !Array.isArray(spots)) {
      throw new Error('Invalid input: residents and spots must be arrays');
    }

    if (residents.length === 0) {
      return { success: false, message: 'No residents' };
    }
    if (spots.length === 0) {
      return { success: false, message: 'No spots' };
    }

    const shuffledResidents = shuffleArray([...residents]);
    const assignments = shuffledResidents.slice(0, spots.length).map((resident, index) => ({
      residentId: resident.id,
      residentName: resident.name,
      spotId: spots[index].id,
      spotLocation: spots[index].location,
    }));

    return {
      success: true,
      assignments,
      unassignedResidents: shuffledResidents.slice(spots.length).map((r) => r.name),
      message: `Raffle completed. ${assignments.length} spots assigned.`,
    };
  } catch (error) {
    console.error('Raffle error:', error.message);
    return { success: false, message: error.message };
  }
};

module.exports = { runRaffle };
