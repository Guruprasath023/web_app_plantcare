import { useState } from "react";
import axios from "axios";

export default function AddPlant() {
  const [name, setName] = useState("");
  const [type, setType] = useState("");
  const [wateringFrequency, setWateringFrequency] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      await axios.post(
        "http://localhost:5000/plants/add",
        {
          name,
          type,
          wateringFrequency,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Plant added successfully 🌱");
      window.location.href = "/dashboard";
    } catch (error) {
      alert("Error adding plant");
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center p-8">
      <div className="bg-gray-800 p-8 rounded-2xl shadow-lg w-full max-w-md">
        <h2 className="text-3xl font-bold mb-6 text-center">
          🌿 Add New Plant
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Plant Name"
            className="w-full p-3 rounded bg-gray-700 focus:outline-none"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <input
            type="text"
            placeholder="Plant Type (Indoor / Outdoor)"
            className="w-full p-3 rounded bg-gray-700 focus:outline-none"
            value={type}
            onChange={(e) => setType(e.target.value)}
            required
          />

          <input
            type="number"
            placeholder="Watering Frequency (days)"
            className="w-full p-3 rounded bg-gray-700 focus:outline-none"
            value={wateringFrequency}
            onChange={(e) => setWateringFrequency(e.target.value)}
            required
          />

          <button
            type="submit"
            className="w-full bg-green-600 hover:bg-green-700 p-3 rounded font-semibold"
          >
            Add Plant
          </button>
          
        </form>
      </div>
    </div>
  );
}
