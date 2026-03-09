const express = require('express');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const connectDB = require('./config/db'); // chemin correct
connectDB();
const missionRoutes = require('./routes/MissionRoute');
const cors = require('cors');
const robotRoutes = require("./routes/RobotRoute")
const alertRoutes = require("./routes/AlertRoutes");


//

const app = express();
const http = require("http")
const {Server} = require("socket.io")

const server = http.createServer(app)

const io = new Server(server,{
cors:{origin:"*"}
})
app.set("io", io)


//
dotenv.config();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

app.use("/api/alerts", alertRoutes);
app.use("/robots",robotRoutes)
app.use('/missions', missionRoutes);


app.get('/', (req, res) => {
  res.send('Backend Smart Robot Running 🚀');
});

// 404 Middleware
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Server Error', error: err.message });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT} 🚀`);
});