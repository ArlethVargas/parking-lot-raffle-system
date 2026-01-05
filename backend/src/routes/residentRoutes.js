const express = require('express');

const router = express.Router();
const {
  registerResident,
  getResidentHistory,
  updateResident,
  deleteResident,
  getResidents,
} = require('../controllers/residentController');

router.post('/register', registerResident);
router.get('/:id/history', getResidentHistory);
router.put('/:id', updateResident);
router.delete('/:id', deleteResident);
router.get('/', getResidents);

module.exports = router;
