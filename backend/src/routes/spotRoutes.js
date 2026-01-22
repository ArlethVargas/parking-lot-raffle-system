const express = require('express');

const router = express.Router();
const {
  getSpots,
  addSpot,
  updateSpot,
  deleteSpot,
} = require('../controllers/spotController');

const { authenticate, authorize } = require('../middleware/auth');

router.get('/', authenticate, authorize('admin'), getSpots);
router.post('/', authenticate, authorize('admin'), addSpot);
router.put('/:id', authenticate, authorize('admin'), updateSpot);
router.delete('/:id', authenticate, authorize('admin'), deleteSpot);

module.exports = router;
