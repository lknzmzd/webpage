import { motion } from "framer-motion";

const bars = [16, 22, 12, 26, 18];

const SignalBars = () => {
  return (
    <div className="flex items-end gap-1">
      {bars.map((height, i) => (
        <motion.span
          key={i}
          className="w-1 rounded-full bg-cyan-300/80"
          style={{ height }}
          animate={{
            opacity: [0.35, 1, 0.35],
            scaleY: [0.75, 1.2, 0.85],
          }}
          transition={{
            duration: 1.4,
            repeat: Infinity,
            delay: i * 0.12,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
};

export default SignalBars;