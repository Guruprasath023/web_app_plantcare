const express = require("express");
const router = express.Router();

router.post("/diagnose", (req, res) => {
  const { symptoms } = req.body;

  let result = {
    problem: "Unknown issue",
    cause: "Insufficient information",
    solution: "Please observe the plant closely",
  };

  // 🌱 RULES
  if (
    symptoms.includes("yellow_leaves") &&
    symptoms.includes("wet_soil")
  ) {
    result = {
      problem: "Overwatering",
      cause: "Roots are suffocating due to excess water",
      solution:
        "Reduce watering frequency and ensure proper drainage",
    };
  } else if (
    symptoms.includes("yellow_leaves") &&
    symptoms.includes("dry_soil")
  ) {
    result = {
      problem: "Underwatering",
      cause: "Plant is not receiving enough water",
      solution:
        "Water the plant regularly and check soil moisture",
    };
  } else if (symptoms.includes("brown_spots")) {
    result = {
      problem: "Fungal or bacterial infection",
      cause: "High humidity or poor air circulation",
      solution:
        "Remove affected leaves and apply fungicide",
    };
  } else if (symptoms.includes("leaf_holes")) {
    result = {
      problem: "Pest infestation",
      cause: "Insects feeding on leaves",
      solution:
        "Use neem oil or insecticidal soap",
    };
  } else if (symptoms.includes("white_powder")) {
    result = {
      problem: "Powdery mildew",
      cause: "Fungal growth due to moisture",
      solution:
        "Improve air flow and apply fungicide",
    };
  }

  res.json(result);
});

module.exports = router;
