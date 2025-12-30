const mongoose = require("mongoose")
const UserSchema = new mongoose.Schema({
    location : String,
    RestaurantName:String,
    menu : String,
    minbudget : String,
    maxbudget : String
})

const UserResto = mongoose.model("resto",UserSchema)
module.exports = UserResto
