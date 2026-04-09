import { useEffect, useState } from "react";
import axios from "axios";
import PlantCharts from "../components/PlantCharts";
import { motion } from "framer-motion";
import SkeletonCard from "../components/SkeletonCard";
import { useNavigate } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";

export default function Dashboard() {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();

  const [plants, setPlants] = useState([]);
  const [weather, setWeather] = useState({
    city: "Loading...",
    temp: "--",
    humidity: "--",
    condition: "Loading...",
  });

  const [loadingPlants, setLoadingPlants] = useState(true);
  const [loadingWeather, setLoadingWeather] = useState(true);

  // 🔐 Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  // ✏️ Edit plant
  const handleEdit = (plant) => {
    localStorage.setItem("editPlant", JSON.stringify(plant));
    navigate("/edit-plant");
  };

  // 🗑 Delete plant
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this plant?")) return;

    try {
      await axios.delete(`http://localhost:5000/plants/${id}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      setPlants(plants.filter((p) => p._id !== id));
    } catch {
      alert("Error deleting plant");
    }
  };

  // 💧 Mark as Watered
  const handleWatered = async (id) => {
    try {
      const res = await axios.put(
        `http://localhost:5000/plants/${id}/water`,
        {},
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      setPlants(plants.map((p) => (p._id === id ? res.data : p)));
    } catch {
      alert("Error updating watering");
    }
  };

  // 🌱 Fetch plants
  useEffect(() => {
    setLoadingPlants(true);
    axios
      .get("http://localhost:5000/plants", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      })
      .then((res) => setPlants(res.data))
      .finally(() => setLoadingPlants(false));
  }, []);

  // 🌦 Fetch weather
  useEffect(() => {
    setLoadingWeather(true);
    axios
      .get("http://localhost:5000/weather", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      })
      .then((res) => setWeather(res.data))
      .catch(() =>
        setWeather({
          city: "Unavailable",
          temp: "--",
          humidity: "--",
          condition: "Unavailable",
        })
      )
      .finally(() => setLoadingWeather(false));
  }, []);

  // 💧 WATERING LOGIC
  const today = new Date().toDateString();

  const waterToday = plants.filter(
    (p) =>
      p.nextWatering &&
      new Date(p.nextWatering).toDateString() === today
  );

  const upcoming = plants.filter((p) => {
    if (!p.nextWatering) return false;
    const diff =
      (new Date(p.nextWatering) - new Date()) /
      (1000 * 60 * 60 * 24);
    return diff > 0 && diff <= 3;
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="
        min-h-screen p-8 transition-colors duration-300
        bg-gray-100 text-gray-900
        dark:bg-gradient-to-br dark:from-[#020617] dark:via-[#0f172a] dark:to-black
        dark:text-white
      "
    >
      {/* HEADER */}
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-4xl font-extrabold tracking-wide">
            🌱 Plantcare Dashboard
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Smart plant scheduling & care at a glance
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => navigate("/add-plant")}
            className="bg-green-600 hover:brightness-110 px-4 py-2 rounded-xl font-semibold shadow-md transition"
          >
            + Add Plant
          </button>

          <button
            onClick={() => navigate("/calendar")}
            className="bg-purple-600 hover:brightness-110 px-4 py-2 rounded-xl font-semibold shadow-md transition"
          >
            📅 Calendar
          </button>

          <button
            onClick={() => navigate("/health")}
            className="bg-emerald-600 hover:brightness-110 px-4 py-2 rounded-xl font-semibold shadow-md transition"
          >
            🌿 Health Assistant
          </button>

          <button
            onClick={() => navigate("/ai-health")}
            className="bg-indigo-600 hover:brightness-110 px-4 py-2 rounded-xl font-semibold shadow-md transition"
          >
            🤖 AI Assistant
          </button>

          <button
            onClick={toggleTheme}
            className="bg-gray-200 text-gray-900 dark:bg-gray-700 dark:text-white px-4 py-2 rounded-xl font-semibold transition"
          >
            {theme === "dark" ? "🌙 Dark" : "☀️ Light"}
          </button>

          <button
            onClick={handleLogout}
            className="bg-red-600 hover:brightness-110 px-4 py-2 rounded-xl font-semibold shadow-md transition"
          >
            Logout
          </button>
        </div>
      </div>

      {/* SUMMARY CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-6xl mb-10">
        {loadingPlants
          ? Array.from({ length: 3 }).map((_, i) => <SkeletonCard key={i} />)
          : [
              ["🌿 Total Plants", plants.length],
              ["💧 Water Today", waterToday.length],
              ["⏰ Upcoming", upcoming.length],
            ].map(([title, value]) => (
              <motion.div
                key={title}
                whileHover={{ scale: 1.04 }}
                className="
                  bg-white text-gray-900
                  dark:bg-white/5 dark:text-white
                  border border-gray-200 dark:border-white/10
                  rounded-2xl p-6 shadow-lg backdrop-blur-md
                "
              >
                <h2 className="text-xl text-green-600 dark:text-green-400">
                  {title}
                </h2>
                <p className="text-4xl font-bold mt-4">{value}</p>
              </motion.div>
            ))}

        {loadingWeather ? (
          <SkeletonCard />
        ) : (
          <div
            className="
              bg-white text-gray-900
              dark:bg-white/5 dark:text-white
              border border-gray-200 dark:border-white/10
              rounded-2xl p-6 shadow-lg backdrop-blur-md
            "
          >
            <h2 className="text-xl text-green-600 dark:text-green-400">
              🌦 Weather
            </h2>
            <p className="text-gray-700 dark:text-gray-300 mt-2">
              {weather.city}
            </p>
            <p className="text-3xl font-bold mt-2">
              🌡 {weather.temp}°C
            </p>
            <p>💧 Humidity: {weather.humidity}%</p>
            <p>☁️ {weather.condition}</p>
          </div>
        )}
      </div>

      {/* CHARTS */}
      <div
        className="
          mt-6 p-6
          bg-white text-gray-900
          dark:bg-white/5 dark:text-white
          border border-gray-200 dark:border-white/10
          rounded-2xl backdrop-blur-md
        "
      >
        <PlantCharts
          total={plants.length}
          waterToday={waterToday.length}
          upcoming={upcoming.length}
          plants={plants}
        />
      </div>

      {/* PLANT LIST */}
      <div className="max-w-5xl mt-10">
        <h2 className="text-2xl font-bold mb-4">Your Plants</h2>

        {plants.length === 0 ? (
          <p className="text-gray-500 dark:text-gray-400">
            No plants added yet 🌱
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {plants.map((plant) => (
              <motion.div
                key={plant._id}
                whileHover={{ y: -6 }}
                className="
                  bg-white text-gray-900
                  dark:bg-white/5 dark:text-white
                  border border-gray-200 dark:border-white/10
                  p-4 rounded-xl shadow-md backdrop-blur-md
                  flex justify-between
                "
              >
                <div>
                  <h3 className="text-lg font-semibold text-green-600 dark:text-green-400">
                    {plant.name}
                  </h3>
                  <p className="text-gray-700 dark:text-gray-300">
                    Type: {plant.type}
                  </p>
                  <p className="text-gray-700 dark:text-gray-300">
                    Water every {plant.wateringFrequency} days
                  </p>
                </div>

                <div className="flex flex-col gap-2">
                  <button
                    onClick={() => handleWatered(plant._id)}
                    className="bg-cyan-600 hover:bg-cyan-700 px-3 py-1 rounded text-white"
                  >
                    💧 Watered
                  </button>
                  <button
                    onClick={() => handleEdit(plant)}
                    className="bg-blue-600 hover:bg-blue-700 px-3 py-1 rounded text-white"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(plant._id)}
                    className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded text-white"
                  >
                    Delete
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}
