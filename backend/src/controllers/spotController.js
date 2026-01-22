const ParkingSpot = require('../models/ParkingSpot');

const getSpots = async (req, res) => {
  try {
    const spots = await ParkingSpot.find().populate('assignedTo', 'name');
    res.json(spots);
  } catch (error) {
    res.status(500).json({ message: 'DB error' });
  }
};

const addSpot = async (req, res) => {
  try {
    const { spotNumber, location } = req.body;
    const spot = new ParkingSpot({ spotNumber, location, isAvailable: true });
    await spot.save();
    res.status(201).json({ message: 'Spot added', spot });
  } catch (error) {
    res.status(500).json({ message: 'DB error' });
  }
};

const updateSpot = async (req, res) => {
  try {
    const { spotNumber, location } = req.body;

    const spot = await ParkingSpot.findByIdAndUpdate(
      req.params.id,
      { spotNumber, location },
      { new: true },
    );

    if (!spot) {
      return res.status(404).json({ message: 'Spot not found' });
    }

    return res.json({ message: 'Spot updated', spot });
  } catch (error) {
    return res.status(500).json({ message: 'DB error' });
  }
};

const deleteSpot = async (req, res) => {
  try {
    const spot = await ParkingSpot.findByIdAndDelete(req.params.id);

    if (!spot) {
      return res.status(404).json({ message: 'Spot not found' });
    }

    return res.json({ message: 'Spot deleted' });
  } catch (error) {
    return res.status(500).json({ message: 'DB error' });
  }
};

module.exports = {
  getSpots,
  addSpot,
  updateSpot,
  deleteSpot,
};
