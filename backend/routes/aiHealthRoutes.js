const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const diagnosePlant = require("../utils/ollamaAssistant");

const router = express.Router();

router.post("/ai-diagnose", authMiddleware, async (req, res) => {
  const { description } = req.body;

  if (!description) {
    return res
      .status(400)
      .json({ message: "Description required" });
  }

  const result = await diagnosePlant(description);

  if (!result) {
    return res.json({
      response:
        "AI assistant unavailable. Please try again later.",
    });
  }

  res.json({ response: result });
});

module.exports = router;
