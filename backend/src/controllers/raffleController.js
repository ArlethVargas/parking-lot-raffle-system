// backend/src/controllers/raffleController.js
const { runRaffle } = require('../services/raffleService');

// Mock data (replace with DB later)
const mockResidents = [
  { id: 1, name: 'Alice' },
  { id: 2, name: 'Bob' },
  { id: 3, name: 'Charlie' },
];
const mockSpots = [
  { id: 1, location: 'A1' },
  { id: 2, location: 'A2' },
];

/**
 * Handles POST /raffle/run - Triggers the raffle.
 */
const triggerRaffle = (req, res) => {
  const result = runRaffle(mockResidents, mockSpots);
  if (result.success) {
    res.status(200).json(result);
  } else {
    res.status(400).json(result);
  }
};

module.exports = { triggerRaffle };
