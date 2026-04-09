import { motion } from "framer-motion";

export default function GlassLayout({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="min-h-screen bg-gradient-to-br from-[#020617] via-[#0f172a] to-black text-white p-8"
    >
      {/* soft glow */}
      <div className="absolute inset-0 bg-green-500/10 blur-3xl -z-10" />

      {children}
      <motion.div
  animate={{ y: [0, -20, 0] }}
  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
  className="absolute top-20 left-1/4 text-4xl opacity-10"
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

    </motion.div>
    
  );
}
