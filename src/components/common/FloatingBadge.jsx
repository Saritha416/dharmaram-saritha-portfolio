import { motion } from "framer-motion";

function FloatingBadge({
  icon: Icon,
  text,
  className = "",
}) {
  return (
    <motion.div
      animate={{
        y: [0, -8, 0],
      }}
      transition={{
        duration: 3,
        repeat: Infinity,
      }}
      className={`absolute bg-white rounded-full border border-slate-200 shadow-xl px-4 py-2 flex items-center gap-2 ${className}`}
    >
      <Icon className="text-blue-600 text-xl" />

      <span className="text-slate-700 font-medium">
        {text}
      </span>
    </motion.div>
  );
}

export default FloatingBadge;