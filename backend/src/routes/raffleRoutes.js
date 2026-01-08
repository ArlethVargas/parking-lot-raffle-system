const express = require('express');

const router = express.Router();
const { triggerRaffle, getRaffleHistory, getNextRaffle } = require('../controllers/raffleController');
const { authenticate, authorize } = require('../middleware/auth');

router.post('/run', authenticate, authorize('admin'), triggerRaffle);
router.get('/history', authenticate, authorize('admin'), getRaffleHistory);
router.get('/next', authenticate, authorize('admin'), getNextRaffle);

module.exports = router;
