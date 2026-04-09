const express = require("express");
const Plant = require("../models/Plant");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

/* ================= ADD PLANT ================= */
router.post("/add", authMiddleware, async (req, res) => {
  try {
    const { name, type, wateringFrequency } = req.body;

    // ✅ VALIDATION (VERY IMPORTANT)
    const frequency = Number(wateringFrequency);
    if (!frequency || isNaN(frequency)) {
      return res.status(400).json({
        message: "Watering frequency must be a valid number",
      });
    }

    const today = new Date();
    const nextWatering = new Date(today);
    nextWatering.setDate(today.getDate() + frequency);

    const plant = new Plant({
      name,
      type,
      wateringFrequency: frequency,
      lastWatered: today,
      nextWatering,
      userId: req.userId,
    });

    await plant.save();
    res.json(plant);
  } catch (err) {
    console.error("ADD PLANT ERROR:", err);
    res.status(500).json({ message: "Error adding plant" });
  }
});

/* ================= GET USER PLANTS ================= */
router.get("/", authMiddleware, async (req, res) => {
  try {
    const plants = await Plant.find({ userId: req.userId });
    res.json(plants);
  } catch (err) {
    console.error("GET PLANTS ERROR:", err);
    res.status(500).json({ message: "Error fetching plants" });
  }
});

/* ================= UPDATE PLANT ================= */
router.put("/:id", authMiddleware, async (req, res) => {
  try {
    const plant = await Plant.findOneAndUpdate(
      { _id: req.params.id, userId: req.userId },
      req.body,
      { new: true }
    );

    if (!plant) {
      return res.status(404).json({ message: "Plant not found" });
    }

    res.json(plant);
  } catch (err) {
    console.error("UPDATE PLANT ERROR:", err);
    res.status(500).json({ message: "Error updating plant" });
  }
});

/* ================= DELETE PLANT ================= */
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const plant = await Plant.findOneAndDelete({
      _id: req.params.id,
      userId: req.userId,
    });

    if (!plant) {
      return res.status(404).json({ message: "Plant not found" });
    }

    res.json({ message: "Plant deleted" });
  } catch (err) {
    console.error("DELETE PLANT ERROR:", err);
    res.status(500).json({ message: "Error deleting plant" });
  }
});

/* ================= MARK AS WATERED ================= */
router.put("/:id/water", authMiddleware, async (req, res) => {
  try {
    const plant = await Plant.findOne({
      _id: req.params.id,
      userId: req.userId,
    });

    if (!plant) {
      return res.status(404).json({ message: "Plant not found" });
    }

    // ✅ HARD DEFAULT
    let frequency = Number(plant.wateringFrequency);
    if (!frequency || isNaN(frequency) || frequency <= 0) {
      frequency = 1;
      plant.wateringFrequency = 1; // 👈 persist fix
    }

    const today = new Date();
    const nextWatering = new Date(today);
    nextWatering.setDate(today.getDate() + frequency);

    plant.lastWatered = today;
    plant.nextWatering = nextWatering;

    await plant.save();
    res.json(plant);
  } catch (err) {
    console.error("WATER ERROR:", err);
    res.status(500).json({ message: "Error updating watering" });
  }
});

module.exports = router;
