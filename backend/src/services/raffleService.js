// backend/src/services/raffleService.js
const { shuffleArray } = require('../utils/randomizer'); // Correct import

/**
 * Runs the raffle to assign parking spots fairly among residents.
 * @param {Array} residents - List of resident objects
 * @param {Array} spots - List of available spot objects
 * @returns {Object} - Assignment results or error
 */
const runRaffle = (residents, spots) => {
  try {
    if (!Array.isArray(residents) || !Array.isArray(spots)) {
      throw new Error('Invalid input: residents and spots must be arrays');
    }
    if (residents.length === 0 || spots.length === 0) {
      return { success: false, message: 'No residents or spots available for raffle' };
    }

    // Shuffle residents for fairness
    const shuffledResidents = shuffleArray([...residents]); // Use shuffleArray directly
    const assignments = [];

    // Assign spots to residents (up to available spots)
    shuffledResidents.forEach((resident, index) => {
      if (index < spots.length) {
        assignments.push({
          residentId: resident.id,
          residentName: resident.name,
          spotId: spots[index].id,
          spotLocation: spots[index].location,
        });
      }
    });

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
