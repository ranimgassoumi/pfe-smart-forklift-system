/*const Alert = require("../models/Alert");

exports.createAlert = async (req, res) => {

  const alert = new Alert(req.body);
  await alert.save();

  res.json(alert);
};

exports.getAlerts = async (req, res) => {

  const alerts = await Alert.find().sort({ date: -1 });

  res.json(alerts);
};*/

const Alert = require('../model/Alert'); 
const io = require('socket.io'); 

exports.createAlert = async (req, res) => {
  try {
    const alert = new Alert(req.body);
    await alert.save();

    // si tu utilises Socket.io pour notifications en temps réel
    if (req.io) req.io.emit('newAlert', alert);

    res.status(201).json(alert);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getAlerts = async (req, res) => {
  try {
    const alerts = await Alert.find().sort({ date: -1 });
    res.json(alerts);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};