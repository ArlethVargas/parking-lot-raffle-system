const express = require('express');

const router = express.Router();

const {
  registerResident,
  getResidentHistory,
  updateResident,
  deleteResident,
  getResidents,
} = require('../controllers/residentController');

const { authenticate, authorize } = require('../middleware/auth');

router.post('/register', registerResident);

router.get(
  '/:id/history',
  authenticate,
  authorize('resident'),
  getResidentHistory,
);

router.get(
  '/',
  authenticate,
  authorize('admin'),
  getResidents,
);

router.put(
  '/:id',
  authenticate,
  authorize('admin'),
  updateResident,
);

router.delete(
  '/:id',
  authenticate,
  authorize('admin'),
  deleteResident,
);

module.exports = router;
