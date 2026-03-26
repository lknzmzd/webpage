import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const ModuleCard = ({ id, title, text, href = "#", children }) => {
  return (
    <motion.a
      href={href}
      whileHover={{ y: -6, scale: 1.01 }}
      transition={{ duration: 0.22, ease: "easeOut" }}
      className="group relative block overflow-hidden rounded-[24px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl"
    >
      <div className="absolute inset-0 opacity-0 transition duration-300 group-hover:opacity-100">
        <div className="absolute -left-10 top-0 h-32 w-32 rounded-full bg-cyan-400/10 blur-3xl" />
        <div className="absolute right-0 top-0 h-px w-full bg-gradient-to-r from-transparent via-cyan-300/70 to-transparent" />
        <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-violet-300/40 to-transparent" />
      </div>

      <div className="absolute left-4 top-4 h-4 w-4 border-l border-t border-cyan-300/30" />
      <div className="absolute bottom-4 right-4 h-4 w-4 border-b border-r border-cyan-300/20" />

      <div className="relative z-10">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-cyan-300/70">
              Module {id}
            </p>

            <h2 className="mt-4 text-2xl font-semibold tracking-tight text-white">
              {title}
            </h2>
          </div>

          <ArrowUpRight
            size={18}
            className="mt-1 shrink-0 text-white/25 transition duration-300 group-hover:text-cyan-200"
          />
        </div>

        {children ? (
          <div className="mt-5">{children}</div>
        ) : (
          <p className="mt-4 max-w-xl text-sm leading-6 text-white/65">{text}</p>
        )}
      </div>
    </motion.a>
  );
};

export default ModuleCard;