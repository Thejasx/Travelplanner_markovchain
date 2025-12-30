const mongoose = require("mongoose")
const UserSchema = new mongoose.Schema({
    location : String,
    HotelName : String,
    Rating : String,
    MaxCapacity: String,
    Rate : String
})

const UserAddHotel = mongoose.model("AddHotel",UserSchema)
module.exports = UserAddHotel
