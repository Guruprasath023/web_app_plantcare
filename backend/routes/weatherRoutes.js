const express = require("express");
const axios = require("axios");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// 🌦 Weather Widget API
router.get("/", authMiddleware, async (req, res) => {
  try {
    const CITY = "Trichy"; // widget default
    const API_KEY = process.env.WEATHER_API_KEY;

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${CITY}&units=metric&appid=${API_KEY}`;

    const response = await axios.get(url);
    const data = response.data;

    res.json({
      city: data.name,
      temp: Math.round(data.main.temp),
      humidity: data.main.humidity,
      condition: data.weather[0].main,
      icon: data.weather[0].icon,
    });
  } catch (err) {
    console.error("Weather widget error:", err.message);
    res.json({
      city: "Unknown",
      temp: "--",
      humidity: "--",
      condition: "Unavailable",
    });
  }
});

module.exports = router;
