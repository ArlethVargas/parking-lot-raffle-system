const express = require('express');

const router = express.Router();

const {
  registerResident,
  getResidentHistory,
  updateResident,
  deleteResident,
  getResidents,
  getMyInfo,
  toggleRaffleRegistration,
  registerForRaffle,
  unregisterFromRaffle,
} = require('../controllers/residentController');

const { authenticate, authorize } = require('../middleware/auth');

router.post(
  '/register',
  authenticate,
  authorize('admin'),
  registerResident,
);

router.get(
  '/:id/history',
  authenticate,
  authorize('resident'),
  getResidentHistory,
);

router.get('/', authenticate, authorize('admin'), getResidents);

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

const authorizeAny = (...roles) => (req, res, next) => {
  if (!req.user) {
    return res.status(403).json({ message: 'Forbidden' });
  }

  if (!roles.includes(req.user.role)) {
    return res.status(403).json({ message: 'Forbidden' });
  }

  return next();
};

router.get('/me', authenticate, authorizeAny('admin', 'resident'), getMyInfo);

router.post(
  '/toggle-registration',
  authenticate,
  authorizeAny('admin', 'resident'),
  toggleRaffleRegistration,
);

router.post('/raffle/register', authenticate, authorizeAny('admin', 'resident'), registerForRaffle);
router.post('/raffle/unregister', authenticate, authorizeAny('admin', 'resident'), unregisterFromRaffle);

module.exports = router;
