const express = require("express");
const router = express.Router();
const {createAlert,getAlerts} = require("../controller/AlertController")

router.post("/create",createAlert);
router.get("/",getAlerts);

module.exports = router;