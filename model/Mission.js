const mongoose = require('mongoose');

const missionSchema = new mongoose.Schema({
  title: { type: String, required: true },
description: { type: String },
  robotId: { type: String, required: true }, // assign robot
  path: { type: [String], required: true },       // ["A", "B"] ou ["depart", "zoneB"]
  line: { type: String },                         
  status: { 
    type: String, 
    enum: ['pending', 'in_progress', 'completed', 'cancelled'], 
    default: 'pending' 
  },
  startTime: { type: Date }, // mission start time
  endTime: { type: Date },   // mission end time
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Mission', missionSchema);