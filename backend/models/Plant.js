const mongoose = require("mongoose");

const PlantSchema = new mongoose.Schema({
  name: String,
  type: String,

  baseWateringFrequency: Number,
  adjustedWateringFrequency: Number,

  lastWatered: Date,
  nextWatering: Date,

  soilMoisture: {
    type: String,
    enum: ["Dry", "Normal", "Wet"],
    default: "Normal",
  },

  riskScore: Number,
  riskLevel: {
    type: String,
    enum: ["Low", "Medium", "High"],
  },

  riskReasons: [String],

  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
});

module.exports = mongoose.model("Plant", PlantSchema);
