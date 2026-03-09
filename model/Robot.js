const mongoose = require("mongoose")

const robotSchema = new mongoose.Schema({

robotId:{
type:String,
required:true
},

status:{
type:String,
enum:["idle","moving","charging","error"],
default:"idle"
},

currentZone:{
type:String
},

battery:{
type:Number
},

updatedAt:{
type:Date,
default:Date.now
}

})

module.exports = mongoose.model("Robot",robotSchema)