const { body, validationResult } = require('express-validator');
const mongoose = require('mongoose');
const Resident = require('../models/Resident');
const Raffle = require('../models/Raffle');

const registerResident = [
  body('name').isLength({ min: 1 }).withMessage('Name is required'),
  async (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    try {
      const { name } = req.body;
      const resident = new Resident({ name });
      await resident.save();
      return res.status(201).json({ message: 'Resident registered', resident });
    } catch (error) {
      return next(error);
    }
  },
];

const getResidents = async (req, res) => {
  try {
    const residents = await Resident.find();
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

    const raffles = await Raffle.find({
      'assignments.residentId': id,
    });

    return res.json({ resident, history: raffles });
  } catch (error) {
    return res.status(500).json({ message: 'DB error' });
  }
};

const deleteResident = async (req, res) => {
  try {
    const resident = await Resident.findByIdAndDelete(req.params.id);
    if (!resident) {
      return res.status(404).json({ message: 'Resident not found' });
    }
    return res.json({ message: 'Resident deleted' });
  } catch (error) {
    return res.status(500).json({ message: 'DB error' });
  }
};

const updateResident = async (req, res) => {
  try {
    const resident = await Resident.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!resident) return res.status(404).json({ message: 'Resident not found' });
    return res.json({ message: 'Resident updated', resident });
  } catch (error) {
    return res.status(500).json({ message: 'DB error' });
  }
};

module.exports = {
  registerResident,
  getResidents,
  getResidentHistory,
  deleteResident,
  updateResident,
};
