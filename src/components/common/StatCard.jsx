import { motion } from "framer-motion";

function StatCard({
  number,
  title,
}) {
  return (
    <motion.div
      whileHover={{
        y: -8,
        scale: 1.03,
      }}
      transition={{ duration: 0.3 }}
      className="relative overflow-hidden rounded-3xl bg-white/70 backdrop-blur-xl border border-white/40 shadow-lg p-7 text-center"
    >
      <div className="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-blue-600 to-cyan-500"></div>

      <h2 className="text-4xl font-extrabold bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
        {number}
      </h2>

      <p className="mt-3 text-slate-600 font-medium tracking-wide">
        {title}
      </p>
    </motion.div>
  );
}

export default StatCard;