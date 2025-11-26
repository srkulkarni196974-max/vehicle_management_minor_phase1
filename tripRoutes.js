const express = require('express');
const router = express.Router();
const { startTrip, endTrip, getTrips } = require('../controllers/tripController');
const auth = require('../middleware/authMiddleware');

router.post('/start', auth(['driver']), startTrip);
router.post('/end', auth(['driver']), endTrip);
router.get('/', auth(['driver', 'fleet_owner', 'admin']), getTrips);

module.exports = router;
