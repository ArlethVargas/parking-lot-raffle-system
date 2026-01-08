const { runRaffle } = require('../services/raffleService');
const Raffle = require('../models/Raffle');

const triggerRaffle = async (req, res) => {
  try {
    const result = await runRaffle();

    if (result.success) {
      const raffle = new Raffle({
        assignments: result.assignments,
      });
      await raffle.save();
    }

    return res.json(result);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Raffle failed' });
  }
};

const getRaffleHistory = async (req, res) => {
  const history = await Raffle.find().sort({ date: -1 });
  res.json(history);
};

module.exports = { triggerRaffle, getRaffleHistory };
