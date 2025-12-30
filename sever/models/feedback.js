const mongoose = require("mongoose")
const UserSchema = new mongoose.Schema({
    rating : String,
    feedback : String 
    
})

const UserFeedback = mongoose.model("AddFeedback",UserSchema)
module.exports = UserFeedback
