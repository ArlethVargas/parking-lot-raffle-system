const { body, validationResult } = require('express-validator');
const mongoose = require('mongoose');
const Resident = require('../models/Resident');
const Raffle = require('../models/Raffle');
const User = require('../models/User');
const ParkingSpot = require('../models/ParkingSpot');

const registerResident = [
  body('name').notEmpty(),
  body('email').isEmail(),
  body('password').isLength({ min: 6 }),

  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const {
      name,
      email,
      password,
      unit,
    } = req.body;
    const existingUser = await User.findOne({ username: email });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const user = await User.create({
      username: email,
      password,
      role: 'resident',
    });

    const resident = await Resident.create({
      name,
      unit,
      user: user._id,
    });

    return res.status(201).json({
      message: 'Resident registered successfully',
      resident,
    });
  },
];

const getResidents = async (req, res) => {
  try {
    const residents = await Resident.find()
      .populate('user', 'username')
      .populate('assignedSpot', 'spotNumber location isAvailable');
    return res.json(residents);
  } catch (error) {
    return res.status(500).json({ message: 'DB error' });
  }
};

const getResidentHistory = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid resident id' });
    }

    const resident = await Resident.findById(id);
    if (!resident) {
      return res.status(404).json({ message: 'Resident not found' });
    }

    const raffles = await Raffle.find({ date: { $gte: resident.registeredAt } }).sort({ date: -1 });

    const history = raffles.map((r) => {
      const assignment = r.assignments.find((a) => a.residentId.toString() === id);
      return {
        _id: r._id,
        date: r.date,
        spotLocation: assignment?.spotLocation ?? null,
        spotNumber: assignment?.spotNumber ?? null,
        unit: assignment ? resident.unit : null,
        result: !!assignment,
        residentId: id,
      };
    });

    const lastAssignment = raffles.find(
      (r) => r.assignments.some((a) => a.residentId.toString() === id),
    );

    if (lastAssignment) {
      const myAssignment = lastAssignment.assignments.find(
        (a) => a.residentId.toString() === id,
      );
      resident.assignedSpot = {
        spotNumber: myAssignment.spotNumber,
        location: myAssignment.spotLocation,
      };
    }

    return res.json({ resident, history });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'DB error' });
  }
};

const deleteResident = async (req, res) => {
  try {
    const resident = await Resident.findById(req.params.id);
    if (!resident) {
      return res.status(404).json({ message: 'Resident not found' });
    }

    await ParkingSpot.updateMany(
      { assignedTo: resident._id },
      { assignedTo: null, isAvailable: true },
    );

    await resident.deleteOne();

    return res.json({ message: 'Resident deleted and spots freed' });
  } catch (error) {
    return res.status(500).json({ message: 'DB error' });
  }
};

const updateResident = async (req, res) => {
  try {
    const {
      name,
      email,
      unit,
      password,
    } = req.body;

    const resident = await Resident.findById(req.params.id);
    if (!resident) {
      return res.status(404).json({ message: 'Resident not found' });
    }

    resident.name = name ?? resident.name;
    resident.unit = unit ?? resident.unit;
    await resident.save();

    const user = await User.findById(resident.user);
    if (email) user.username = email;
    if (password) user.password = password;
    await user.save();

    return res.json({ message: 'Resident updated', resident });
  } catch (error) {
    return res.status(500).json({ message: 'DB error' });
  }
};

const getMyInfo = async (req, res) => {
  const resident = await Resident.findOne({ user: req.user.id }).populate(
    'assignedSpot',
    'spotNumber location isAvailable',
  );
  return res.json(resident);
};

const toggleRaffleRegistration = async (req, res) => {
  try {
    const resident = await Resident.findOne({ user: req.user.id });
    if (!resident) {
      return res.status(404).json({ message: 'Resident not found' });
    }

    resident.registeredForRaffle = !resident.registeredForRaffle;
    await resident.save();

    return res.json({ success: true, registered: resident.registeredForRaffle });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, message: 'DB error' });
  }
};

const registerForRaffle = async (req, res) => {
  const resident = await Resident.findOne({ user: req.user.id });
  if (!resident) {
    return res.status(404).json({ message: 'Resident not found' });
  }

  resident.registeredForRaffle = true;
  await resident.save();

  return res.json({
    message: 'Resident registered for raffle',
    resident,
  });
};

const unregisterFromRaffle = async (req, res) => {
  const resident = await Resident.findOne({ user: req.user.id });
  if (!resident) {
    return res.status(404).json({ message: 'Resident not found' });
  }

  resident.registeredForRaffle = false;
  await resident.save();

  return res.json({
    message: 'Resident unregistered from raffle',
    resident,
  });
};

module.exports = {
  registerResident,
  getResidents,
  updateResident,
  deleteResident,
  getResidentHistory,
  getMyInfo,
  toggleRaffleRegistration,
  registerForRaffle,
  unregisterFromRaffle,
};
