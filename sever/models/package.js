const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
    locationId: { type: String, required: true },
    duration: { type: String, required: true },
    companion: { type: String, required: true },
    email: { type: String, required: true },
    selectedRestaurants: { type: [String], default: [] },  // Store restaurant IDs or names
    selectedHotels: { type: [String], default: [] },        // Store hotel IDs or names
    createdAt: { type: Date, default: Date.now }
});

const Booking = mongoose.model('Booking', bookingSchema);
module.exports = Booking;
