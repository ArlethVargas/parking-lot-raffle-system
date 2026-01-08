const ParkingSpot = require('../models/ParkingSpot');

const getSpots = async (req, res) => {
  try {
    const spots = await ParkingSpot.find();
    res.json(spots);
  } catch (error) {
    res.status(500).json({ message: 'DB error' });
  }
};

const addSpot = async (req, res) => {
  try {
    const { location } = req.body;
    const spot = new ParkingSpot({ location, isAvailable: true });
    await spot.save();
    res.status(201).json({ message: 'Spot added', spot });
  } catch (error) {
    res.status(500).json({ message: 'DB error' });
  }
};

module.exports = { getSpots, addSpot };
