const Robot = require("../model/Robot")
const RobotTelemetry = require("../model/RobotTelemetry")
const Alert = require("../model/Alert")

const MAX_WEIGHT = 10 // kg


// -----------------------------
// Update Robot Status
// -----------------------------

const updateRobotStatus = async (req, res) => {
  try {
    const io = req.app.get("io")  // ✅ هنا صحيح
    const { robotId, status, currentZone, battery, weight } = req.body

    let robot = await Robot.findOne({ robotId })

    if (!robot) {
      robot = await Robot.create({
        robotId,
        status,
        currentZone,
        battery,
        weight
      })
    } else {
      robot.status = status
      robot.currentZone = currentZone
      robot.battery = battery
      robot.weight = weight
      robot.updatedAt = new Date()
      await robot.save()
    }

    // broadcast realtime
    io.emit("robot_update", robot)

    res.json(robot)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}


// -----------------------------
// Robot Telemetry
// -----------------------------

const updateTelemetry = async (req, res) => {
  try {
    const io = req.app.get("io")  // ✅ داخل الفنكشن
    const { robotId, battery, speed, obstacleDetected, currentZone, status, weight } = req.body

    const telemetry = await RobotTelemetry.create({
      robotId,
      battery,
      speed,
      obstacleDetected,
      currentZone,
      status,
      weight
    })

    let alerts = []

    if (battery < 20) {
      const alert = await Alert.create({
        robotId,
        type: "LOW_BATTERY",
        message: "Battery below 20%",
        level: "critical"
      })
      alerts.push(alert)
    }

    if (obstacleDetected) {
      const alert = await Alert.create({
        robotId,
        type: "OBSTACLE",
        message: "Obstacle detected",
        level: "warning"
      })
      alerts.push(alert)
    }

    if (weight > 10) {
      const alert = await Alert.create({
        robotId,
        type: "OVERLOAD",
        message: `Overload detected: ${weight}kg`,
        level: "critical"
      })
      alerts.push(alert)
    }

    // broadcast alerts
    alerts.forEach(alert => io.emit("robot_alert", alert))

    res.json({ telemetry, alerts })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

module.exports = {
updateRobotStatus,
updateTelemetry
}