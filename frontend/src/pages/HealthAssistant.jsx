import { useState } from "react";
import axios from "axios";

export default function HealthAssistant() {
  const [symptoms, setSymptoms] = useState([]);
  const [result, setResult] = useState(null);

  const toggle = (value) => {
    setSymptoms((prev) =>
      prev.includes(value)
        ? prev.filter((s) => s !== value)
        : [...prev, value]
    );
  };

  const diagnose = async () => {
    const res = await axios.post(
      "http://localhost:5000/health/diagnose",
      { symptoms }
    );
    setResult(res.data);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <h1 className="text-3xl font-bold mb-6">
        🌿 Plant Health Assistant
      </h1>

      <div className="bg-gray-800 p-6 rounded-xl mb-6">
        <h2 className="text-xl mb-4">Select symptoms:</h2>

        {[
          ["yellow_leaves", "Yellow leaves"],
          ["wet_soil", "Wet soil"],
          ["dry_soil", "Dry soil"],
          ["brown_spots", "Brown spots"],
          ["leaf_holes", "Holes in leaves"],
          ["white_powder", "White powder on leaves"],
        ].map(([key, label]) => (
          <label key={key} className="block mb-2">
            <input
              type="checkbox"
              className="mr-2"
              onChange={() => toggle(key)}
            />
            {label}
          </label>
        ))}

        <button
          onClick={diagnose}
          className="mt-4 bg-green-600 px-4 py-2 rounded"
        >
          Diagnose
        </button>
      </div>

      {result && (
        <div className="bg-gray-800 p-6 rounded-xl">
          <h2 className="text-xl text-green-400 mb-2">
            Problem: {result.problem}
          </h2>
          <p><b>Cause:</b> {result.cause}</p>
          <p><b>Solution:</b> {result.solution}</p>
        </div>
      )}
    </div>
  );
}
