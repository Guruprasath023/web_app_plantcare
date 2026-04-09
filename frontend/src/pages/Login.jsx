import { useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  // 🌱 Live plant tips
  const tips = [
    "💡 Tip: Overwatering is the #1 reason houseplants die",
    "🌱 Plants grow faster with consistent care",
    "☀️ Morning sunlight is better than afternoon heat",
    "💧 Always check soil before watering",
    "🍃 Healthy roots mean healthy leaves",
  ];

  const tip = tips[Math.floor(Math.random() * tips.length)];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await axios.post(
        "http://localhost:5000/auth/login",
        { email, password }
      );

      localStorage.setItem("token", res.data.token);
      window.location.href = "/dashboard";
    } catch {
      alert("Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#020617] via-[#0f172a] to-black relative overflow-hidden">

      {/* 🍃 Floating leaf animation */}
      <motion.div
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-20 left-1/4 text-4xl opacity-20"
      >
        🍃
      </motion.div>

      <motion.div
        animate={{ y: [0, -30, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-20 right-1/4 text-5xl opacity-10"
      >
        🍃
      </motion.div>

      {/* 🌟 Login Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="relative bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl shadow-2xl p-8 w-full max-w-md"
      >
        {/* ✨ Soft glow */}
        <div className="absolute inset-0 rounded-2xl bg-green-500/10 blur-2xl -z-10" />

        <h2 className="text-3xl font-bold mb-6 text-center text-white">
          🌱 Plantcare Login
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            className="w-full p-3 rounded bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-green-500"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full p-3 rounded bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-green-500"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-green-600 hover:bg-green-700 p-3 rounded font-semibold transition disabled:opacity-60"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        {/* 🌱 Live Plant Tip */}
        <p className="text-center text-sm text-gray-400 mt-4 italic">
          {tip}
        </p>

        <p className="text-center text-gray-400 mt-4">
          Don’t have an account?{" "}
          <span
            className="text-green-400 cursor-pointer hover:underline"
            onClick={() => (window.location.href = "/register")}
          >
            Register
          </span>
        </p>
      </motion.div>
    </div>
  );
}
