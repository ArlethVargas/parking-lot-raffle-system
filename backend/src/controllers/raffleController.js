const cron = require('node-cron');
const { runRaffle } = require('../services/raffleService');
const Raffle = require('../models/Raffle');

let scheduledRaffle = null;

if (process.env.NODE_ENV !== 'test') {
  scheduledRaffle = cron.schedule(
    '0 0 1 */3 *',
    async () => {
      try {
        await runRaffle();
      } catch (err) {
        console.error('Scheduled raffle failed:', err);
      }
    },
    { scheduled: true },
  );
}

const triggerRaffle = async (req, res) => {
  try {
    const { force } = req.body || {};
    const result = await runRaffle({ force });

    if (!result.success) {
      return res.status(400).json(result);
    }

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

const getNextRaffle = async (req, res) => {
  try {
    const nextDate = scheduledRaffle
      ? scheduledRaffle.nextDates().toDate()
      : null;

    const lastRaffle = await Raffle.findOne().sort({ date: -1 });

    res.json({ nextDate, lastRaffle });
  } catch (error) {
    console.error('Error fetching next raffle:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch next raffle',
    });
  }
};

module.exports = { triggerRaffle, getRaffleHistory, getNextRaffle };
