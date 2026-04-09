import { useEffect, useState } from "react";
import axios from "axios";

export default function EditPlant() {
  const [plant, setPlant] = useState(null);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("editPlant"));
    setPlant(data);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    await axios.put(
      `http://localhost:5000/plants/${plant._id}`,
      {
        name: plant.name,
        type: plant.type,
        wateringFrequency: plant.wateringFrequency,
      },
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );

    localStorage.removeItem("editPlant");
    window.location.href = "/dashboard";
  };

  if (!plant) return null;

  return (
    <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center p-8">
      <div className="bg-gray-800 p-8 rounded-2xl shadow-lg w-full max-w-md">
        <h2 className="text-3xl font-bold mb-6 text-center">
          ✏️ Edit Plant
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            className="w-full p-3 rounded bg-gray-700"
            value={plant.name}
            onChange={(e) => setPlant({ ...plant, name: e.target.value })}
          />

          <input
            className="w-full p-3 rounded bg-gray-700"
            value={plant.type}
            onChange={(e) => setPlant({ ...plant, type: e.target.value })}
          />

          <input
            type="number"
            className="w-full p-3 rounded bg-gray-700"
            value={plant.wateringFrequency}
            onChange={(e) =>
              setPlant({ ...plant, wateringFrequency: e.target.value })
            }
          />

          <button className="w-full bg-green-600 hover:bg-green-700 p-3 rounded font-semibold">
            Update Plant
          </button>
        </form>
      </div>
    </div>
  );
}
