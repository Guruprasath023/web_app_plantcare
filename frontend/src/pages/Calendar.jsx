import { useEffect, useState } from "react";
import axios from "axios";

export default function Calendar() {
  const [plants, setPlants] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/plants", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      })
      .then((res) => setPlants(res.data));
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <h1 className="text-3xl font-bold mb-6">📅 Watering Calendar</h1>

      {plants.map((plant) => (
        <div
          key={plant._id}
          className="bg-gray-800 p-4 rounded mb-3"
        >
          <h2 className="text-green-400 font-semibold">
            {plant.name}
          </h2>
          <p>
            Next watering:{" "}
            {new Date(plant.nextWatering).toDateString()}
          </p>
        </div>
      ))}
    </div>
  );
}
