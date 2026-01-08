const { runRaffle } = require('../services/raffleService');
const Raffle = require('../models/Raffle');

const triggerRaffle = async (req, res) => {
  try {
    const result = await runRaffle();

    if (!result.success) {
      return res.status(400).json(result);
    }

    const raffle = new Raffle({
      assignments: result.assignments,
    });

    await raffle.save();
    return res.json(result);
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: 'Raffle failed',
    });
  }
};

const getRaffleHistory = async (req, res) => {
  try {
    const history = await Raffle.find().sort({ date: -1 });
    return res.json(history);
  } catch (error) {
    console.error('Error fetching raffle history:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch raffle history',
    });
  }
};

module.exports = { triggerRaffle, getRaffleHistory };
