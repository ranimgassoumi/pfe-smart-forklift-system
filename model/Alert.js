const mongoose = require("mongoose")

const alertSchema = new mongoose.Schema({

robotId:String,

type:{
type:String,
enum:[
"LOW_BATTERY",
"OBSTACLE",
"MOTOR_ERROR",
"SENSOR_ERROR",
"OVERLOAD"
]
},

message:String,

level:{
type:String,
enum:["warning","critical"],
default:"warning"
},

createdAt:{
type:Date,
default:Date.now
}

})

module.exports = mongoose.model("Alert",alertSchema)