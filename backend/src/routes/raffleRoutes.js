const express = require('express');

const router = express.Router();
const { triggerRaffle } = require('../controllers/raffleController');

router.post('/run', triggerRaffle);

module.exports = router;
