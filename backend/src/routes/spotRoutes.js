const express = require('express');

const router = express.Router();
const { getSpots, addSpot } = require('../controllers/spotController');

router.get('/', getSpots);
router.post('/', addSpot);

module.exports = router;
