const Mission = require('../model/Mission');

//responsable cree mission
const createMission = async (req, res) => {
  try {
    const mission = await Mission.create(req.body);
    res.status(201).json(mission);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// responsable Start a mission 
const startMission = async (req, res) => {
  try {
    const { id } = req.params;
    const mission = await Mission.findByIdAndUpdate(
      id,
      { status: 'in_progress', startTime: new Date() },
      { new: true }
    );

    if (!mission) return res.status(404).json({ message: 'Mission not found' });

    res.status(200).json({ message: 'Mission started', mission });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// responsable Complete a mission
const completeMission = async (req, res) => {
  try {
    const { id } = req.params;
    const mission = await Mission.findByIdAndUpdate(
      id,
      { status: 'completed', endTime: new Date() },
      { new: true }
    );

    if (!mission) return res.status(404).json({ message: 'Mission not found' });

    res.status(200).json({ message: 'Mission completed', mission });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// responsable Cancel a mission
const cancelMission = async (req, res) => {
  try {
    const { id } = req.params;
    const mission = await Mission.findByIdAndUpdate(
      id,
      { status: 'cancelled', endTime: new Date() },
      { new: true }
    );

    if (!mission) return res.status(404).json({ message: 'Mission not found' });

    res.status(200).json({ message: 'Mission cancelled', mission });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// admin Get all missions
const getMissions = async (req, res) => {
  try {
    const missions = await Mission.find();
    res.status(200).json(missions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// admin Get missions by ID

const getMissionById = async (req, res) => {
  try {
    const mission = await Mission.findById(req.params.id);
    if (!mission) return res.status(404).json({ message: 'Mission not found' });
    res.json(mission);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// admin Get missions by robot
const getMissionsByRobot = async (req, res) => {
  try {
    const { robotId } = req.params;
    const missions = await Mission.find({ robotId });
    res.status(200).json(missions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//responsable

const updateMission = async (req, res) => {
  try {
    const mission = await Mission.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!mission) return res.status(404).json({ message: 'Mission not found' });
    res.json(mission);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

//responsable
const deleteMission = async (req, res) => {
  try {
    const mission = await Mission.findByIdAndDelete(req.params.id);
    if (!mission) return res.status(404).json({ message: 'Mission not found' });
    res.json({ message: 'Mission deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// robot fetch next mission
const getNextMissionForRobot = async (req, res) => {
  try {

    const { robotId } = req.params;

    const mission = await Mission.findOne({
      robotId: robotId,
      status: "pending"
    }).sort({ createdAt: 1 });

    if (!mission) {
      return res.json({ message: "No mission available" });
    }

    res.json(mission);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


const getHistory = async (req, res) => {

  const missions = await Mission.find().sort({ createdAt: -1 });

  res.json(missions);
};

module.exports = {
  createMission,
  startMission,
  completeMission,
  cancelMission,
  getMissions,
  getMissionById,
  getMissionsByRobot,
  updateMission,
  deleteMission,
  getNextMissionForRobot,
  getHistory
};

