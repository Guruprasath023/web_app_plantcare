const axios = require("axios");

async function diagnosePlantWithOllama(text) {
  try {
    const response = await axios.post(
      "http://127.0.0.1:11434/api/generate",
      {
        model: "phi:latest",
        prompt: `
You are a plant health assistant.
Give short, practical advice.
Avoid unnecessary explanations.

Issue:
"${text}"

Format strictly as:
Problem:
Cause:
Treatment:
Prevention:
        `,
        stream: false,
        options: {
          temperature: 0.2,
          num_predict: 80,
        },
      },
      { timeout: 30000 }
    );

    return response.data.response;
  } catch (err) {
    if (err.response) {
      console.error("Ollama error:", err.response.data);
    } else {
      console.error("Ollama connection error:", err.message);
    }
    return null;
  }
}

module.exports = diagnosePlantWithOllama;
