const express = require('express');
const router = express.Router();
const { addDriver, getDrivers, assignVehicle } = require('../controllers/driverController');
const auth = require('../middleware/authMiddleware');

router.post('/', auth(['admin', 'fleet_owner']), addDriver);
router.get('/', auth(['admin', 'fleet_owner']), getDrivers);
router.post('/assign', auth(['admin', 'fleet_owner']), assignVehicle);

module.exports = router;
