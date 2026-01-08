const express = require('express');

const router = express.Router();
const { triggerRaffle, getRaffleHistory } = require('../controllers/raffleController');

router.post('/run', triggerRaffle);
router.get('/history', getRaffleHistory);

module.exports = router;
