require("dotenv").config(); // ✅ MUST be first

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose
  .connect("mongodb://127.0.0.1:27017/plantcare")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

// Routes
const authRoutes = require("./routes/authRoutes");
const plantRoutes = require("./routes/plantRoutes");

app.use("/auth", authRoutes);
app.use("/plants", plantRoutes);

// Test route
app.get("/", (req, res) => {
  res.send("Plantcare Backend Running 🌱");
});

// 🔁 START CRON AFTER DB CONNECTS
require("./cron/waterReminder");

// Start server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});
const healthRoutes = require("./routes/healthRoutes");
app.use("/health", healthRoutes);
const aiHealthRoutes = require("./routes/aiHealthRoutes");
app.use("/health", aiHealthRoutes);
const weatherRoutes = require("./routes/weatherRoutes");
app.use("/weather", weatherRoutes);
