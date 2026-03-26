import { motion } from "framer-motion";

const StatusPill = ({ label = "ACTIVE" }) => {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1.5 text-xs uppercase tracking-[0.22em] text-cyan-200">
      <motion.span
        className="h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_10px_rgba(103,232,249,0.9)]"
        animate={{
          opacity: [0.4, 1, 0.4],
          scale: [0.9, 1.2, 0.9],
        }}
        transition={{
          duration: 1.6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      {label}
    </div>
  );
};

export default StatusPill;