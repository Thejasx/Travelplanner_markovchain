const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
    image: String,
    location: String,
    latitude: Number,  // Changed to Number
    longitude: Number, // Changed to Number
    details: String,
    minbudget: Number,  // Changed to Number
    maxbudget: Number   // Changed to Number
});

const UserPlace = mongoose.model("addplace", UserSchema);
module.exports = UserPlace;
