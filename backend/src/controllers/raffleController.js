const cron = require('node-cron');
const { runRaffle } = require('../services/raffleService');
const Raffle = require('../models/Raffle');
const Resident = require('../models/Resident');
const ParkingSpot = require('../models/ParkingSpot');

const scheduledRaffle = cron.schedule('0 0 1 */3 *', async () => {
  console.log('Running scheduled raffle...');
  const residents = await Resident.find();
  const spots = await ParkingSpot.find({ isAvailable: true });
  const result = runRaffle(residents, spots);

  if (result.success) {
    const raffle = new Raffle({ assignments: result.assignments });
    await raffle.save();
    console.log('Scheduled raffle completed');
  }
}, { scheduled: true });

const triggerRaffle = async (req, res) => {
  try {
    const residents = await Resident.find();
    const spots = await ParkingSpot.find({ isAvailable: true });
    const result = runRaffle(residents, spots);

    if (!result.success) {
      return res.status(400).json(result);
    }

    const raffle = new Raffle({ assignments: result.assignments });
    await raffle.save();
    return res.json(result);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, message: 'Raffle failed' });
  }
};

const getRaffleHistory = async (req, res) => {
  try {
    const history = await Raffle.find().sort({ date: -1 });
    return res.json(history);
  } catch (error) {
    console.error('Error fetching raffle history:', error);
    return res.status(500).json({ success: false, message: 'Failed to fetch raffle history' });
  }
};

const getNextRaffle = async (req, res) => {
  try {
    const nextDate = scheduledRaffle.nextDates().toDate();
    const lastRaffle = await Raffle.findOne().sort({ date: -1 });
    res.json({ nextDate, lastRaffle });
  } catch (error) {
    console.error('Error fetching next raffle:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch next raffle' });
  }
};

module.exports = { triggerRaffle, getRaffleHistory, getNextRaffle };
