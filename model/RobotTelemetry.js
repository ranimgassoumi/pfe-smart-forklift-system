const mongoose = require("mongoose");

const robotTelemetrySchema = new mongoose.Schema({

robotId:{
type:String,
required:true
},
weight:{
type:Number
},

battery:{
type:Number,
required:true
},

speed:{
type:Number
},

obstacleDetected:{
type:Boolean,
default:false
},

temperature:{
type:Number
},

currentZone:{
type:String
},

status:{
type:String,
enum:["idle","moving","error","charging"],
default:"idle"
},

createdAt:{
type:Date,
default:Date.now
}

})

module.exports = mongoose.model("RobotTelemetry",robotTelemetrySchema)