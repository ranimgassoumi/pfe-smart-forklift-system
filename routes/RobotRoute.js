const express = require("express")
const router = express.Router()

const {updateRobotStatus,updateTelemetry} = require("../controller/RobotController")

router.post("/status",updateRobotStatus)
router.post("/telemetry",updateTelemetry)


module.exports = router