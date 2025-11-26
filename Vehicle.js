const mongoose = require('mongoose');

const vehicleSchema = new mongoose.Schema({
    ownerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    registrationNumber: { type: String, required: true, unique: true },
    model: { type: String, required: true },
    type: { type: String, required: true }, // e.g., Truck, Car, Bike
    serviceDate: { type: Date },
    insuranceExpiry: { type: Date },
    permitExpiry: { type: Date },
    documents: [{ type: String }], // URLs to uploaded docs
    currentDriver: { type: mongoose.Schema.Types.ObjectId, ref: 'Driver' }
}, { timestamps: true });

module.exports = mongoose.model('Vehicle', vehicleSchema);
