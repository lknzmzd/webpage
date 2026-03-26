import { motion } from "framer-motion";

const BackgroundSystemFX = () => {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Animated glows */}
      <motion.div
        className="absolute left-[10%] top-[8%] h-[320px] w-[320px] rounded-full bg-cyan-400/12 blur-[110px]"
        animate={{
          x: [0, 40, -20, 0],
          y: [0, 30, 10, 0],
          scale: [1, 1.08, 0.96, 1],
        }}
        transition={{
          duration: 16,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="absolute right-[8%] top-[20%] h-[280px] w-[280px] rounded-full bg-violet-500/10 blur-[100px]"
        animate={{
          x: [0, -30, 20, 0],
          y: [0, 25, -15, 0],
          scale: [1, 0.95, 1.07, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="absolute bottom-[8%] left-[35%] h-[260px] w-[260px] rounded-full bg-cyan-300/8 blur-[100px]"
        animate={{
          x: [0, 20, -25, 0],
          y: [0, -25, 10, 0],
          scale: [1, 1.06, 0.94, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Grid */}
      <div
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)
          `,
          backgroundSize: "42px 42px",
        }}
      />

      {/* Scan lines */}
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(to bottom, rgba(255,255,255,0.12) 1px, transparent 1px)",
          backgroundSize: "100% 6px",
        }}
      />

      {/* Animated scan beam */}
      <motion.div
        className="absolute left-0 right-0 h-[1px] bg-cyan-300/20 shadow-[0_0_20px_rgba(34,211,238,0.35)]"
        animate={{
          top: ["-10%", "110%"],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "linear",
          repeatDelay: 2,
        }}
      />

      {/* Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_38%,rgba(0,0,0,0.88)_100%)]" />

      {/* Noise overlay */}
      <div
        className="absolute inset-0 opacity-[0.035] mix-blend-soft-light"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160' viewBox='0 0 160 160'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Ccircle cx='1' cy='1' r='1'/%3E%3Ccircle cx='40' cy='70' r='1'/%3E%3Ccircle cx='100' cy='50' r='1'/%3E%3Ccircle cx='130' cy='120' r='1'/%3E%3Ccircle cx='70' cy='130' r='1'/%3E%3C/g%3E%3C/svg%3E\")",
        }}
      />
    </div>
  );
};

export default BackgroundSystemFX;