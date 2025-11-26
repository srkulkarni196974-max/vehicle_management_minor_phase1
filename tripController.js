const Trip = require('../models/Trip');
const Vehicle = require('../models/Vehicle');
const Driver = require('../models/Driver');

// Start a new trip
exports.startTrip = async (req, res) => {
    try {
        const { vehicleId, startLocation, purpose } = req.body;

        // Find driver profile for the logged-in user
        const driver = await Driver.findOne({ userId: req.user.id });
        if (!driver) return res.status(404).json({ message: 'Driver profile not found' });

        // Check if vehicle is available
        const vehicle = await Vehicle.findById(vehicleId);
        if (!vehicle) return res.status(404).json({ message: 'Vehicle not found' });

        // Create trip
        const trip = new Trip({
            driverId: driver._id,
            vehicleId,
            startTime: Date.now(),
            startLocation,
            purpose,
            status: 'Ongoing'
        });

        await trip.save();

        // Update driver status
        driver.status = 'On Trip';
        await driver.save();

        res.status(201).json({ message: 'Trip started', trip });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

// End trip
exports.endTrip = async (req, res) => {
    try {
        const { tripId, endLocation, distance } = req.body;

        const trip = await Trip.findById(tripId);
        if (!trip) return res.status(404).json({ message: 'Trip not found' });
        if (trip.status === 'Completed') return res.status(400).json({ message: 'Trip already completed' });

        trip.endTime = Date.now();
        trip.endLocation = endLocation;
        trip.distance = distance;
        trip.status = 'Completed';
        await trip.save();

        // Update driver status
        await Driver.findByIdAndUpdate(trip.driverId, { status: 'Available' });

        res.json({ message: 'Trip completed', trip });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

// Get trips (for driver or owner)
exports.getTrips = async (req, res) => {
    try {
        let query = {};

        if (req.user.role === 'driver') {
            const driver = await Driver.findOne({ userId: req.user.id });
            if (driver) query.driverId = driver._id;
        } else if (req.user.role === 'fleet_owner' || req.user.role === 'admin') {
            // Owners see trips for their vehicles
            const vehicles = await Vehicle.find({ ownerId: req.user.id }).select('_id');
            const vehicleIds = vehicles.map(v => v._id);
            query.vehicleId = { $in: vehicleIds };
        }

        const trips = await Trip.find(query)
            .populate('vehicleId', 'registrationNumber model')
            .populate('driverId', 'licenseNumber')
            .sort({ startTime: -1 });

        res.json(trips);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};
