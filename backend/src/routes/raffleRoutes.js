const express = require('express');

const router = express.Router();
const { triggerRaffle, getRaffleHistory } = require('../controllers/raffleController');
const { authenticate, authorize } = require('../middleware/auth');

router.post('/run', authenticate, authorize('admin'), triggerRaffle);
router.get('/history', authenticate, authorize('admin'), getRaffleHistory);

module.exports = router;
