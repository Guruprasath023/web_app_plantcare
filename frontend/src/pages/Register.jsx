import { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await axios.post("http://localhost:5000/auth/register", {
        name,
        email,
        password,
      });

      setSuccess(true);

      setTimeout(() => {
        window.location.href = "/";
      }, 2000);
    } catch {
      alert("Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#020617] via-[#0f172a] to-black relative overflow-hidden">

      {/* 🍃 Floating leaf */}
      <motion.div
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 6, repeat: Infinity }}
        className="absolute top-24 left-1/4 text-4xl opacity-20"
      >
        🍃
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="relative bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl shadow-2xl p-8 w-full max-w-md"
      >
        <div className="absolute inset-0 bg-green-500/10 blur-2xl -z-10 rounded-2xl" />

        {!success ? (
          <>
            <h2 className="text-3xl font-bold mb-6 text-center text-white">
              🌱 Create Account
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                placeholder="Full Name"
                className="w-full p-3 rounded bg-gray-800 text-white focus:ring-2 focus:ring-green-500 outline-none"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />

              <input
                type="email"
                placeholder="Email"
                className="w-full p-3 rounded bg-gray-800 text-white focus:ring-2 focus:ring-green-500 outline-none"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <input
                type="password"
                placeholder="Password"
                className="w-full p-3 rounded bg-gray-800 text-white focus:ring-2 focus:ring-green-500 outline-none"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              <button
                disabled={loading}
                className="w-full bg-green-600 hover:bg-green-700 p-3 rounded font-semibold transition disabled:opacity-60"
              >
                {loading ? "Creating account..." : "Register"}
              </button>
            </form>
          </>
        ) : (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-center py-10"
          >
            <div className="text-6xl mb-4">✅</div>
            <h2 className="text-2xl font-bold text-green-400">
              Account Created!
            </h2>
            <p className="text-gray-400 mt-2">
              Redirecting to login…
            </p>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
