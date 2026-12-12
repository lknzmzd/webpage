import { motion } from "framer-motion";
import {
  Cpu,
  Orbit,
  FlaskConical,
  Globe,
  ArrowUpRight,
} from "lucide-react";

const domainNodes = [
  {
    id: "01",
    name: "lknzmzd.com",
    type: "CORE",
    status: "ACTIVE",
    role: "Main system interface",
    href: "https://www.lknzmzd.com",
    icon: Cpu,
  },
  {
    id: "02",
    name: "lknzmzd.xyz",
    type: "HUB",
    status: "ACTIVE",
    role: "Routing + experimental layer",
    href: "https://lknzmzd.xyz",
    icon: Orbit,
  },
  
  {
    id: "03",
    name: "lknzmzd.net",
    type: "STATIC",
    status: "IDLE",
    role: "External representation",
    href: "https://lknzmzd.net",
    icon: Globe,
  },
];

const typeClasses = {
  CORE: "border-cyan-400/20 bg-cyan-400/10 text-cyan-200",
  HUB: "border-violet-400/20 bg-violet-400/10 text-violet-200",
  STAGING: "border-amber-400/20 bg-amber-400/10 text-amber-200",
  STATIC: "border-white/10 bg-white/5 text-white/70",
};

const statusClasses = {
  ACTIVE: {
    dot: "bg-cyan-300 shadow-[0_0_10px_rgba(103,232,249,0.9)]",
    text: "text-cyan-200",
  },
  TESTING: {
    dot: "bg-amber-300 shadow-[0_0_10px_rgba(252,211,77,0.85)]",
    text: "text-amber-200",
  },
  IDLE: {
    dot: "bg-white/35",
    text: "text-white/55",
  },
};

function StatusDot({ status }) {
  const styles = statusClasses[status];

  return (
    <span className="relative inline-flex h-2.5 w-2.5">
      <span
        className={`absolute inline-flex h-full w-full rounded-full ${
          status === "ACTIVE" || status === "TESTING" ? "animate-ping" : ""
        } ${styles.dot} opacity-75`}
      />
      <span
        className={`relative inline-flex h-2.5 w-2.5 rounded-full ${styles.dot}`}
      />
    </span>
  );
}

const BuildDomainModule = () => {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {domainNodes.map((node) => {
        const Icon = node.icon;
        const typeClass = typeClasses[node.type];
        const statusClass = statusClasses[node.status];

        return (
          <motion.a
            key={node.id}
            href={node.href}
            target="_blank"
            rel="noreferrer"
            whileHover={{ y: -3, scale: 1.01 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="group/node relative overflow-hidden rounded-2xl border border-white/10 bg-black/35 p-4 transition duration-300 hover:border-cyan-300/25 hover:bg-black/45"
          >
            <div className="absolute inset-0 opacity-0 transition duration-300 group-hover/node:opacity-100">
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/60 to-transparent" />
              <div className="absolute -right-4 -top-4 h-16 w-16 rounded-full bg-cyan-400/10 blur-2xl" />
            </div>

            <div className="relative z-10">
              <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 items-start gap-3">
                  <div className="mt-0.5 rounded-xl border border-white/10 bg-white/5 p-2 text-white/70">
                    <Icon size={16} />
                  </div>

                  <div className="min-w-0">
                    <p className="text-[11px] uppercase tracking-[0.24em] text-white/35">
                      Node {node.id}
                    </p>
                    <h4 className="mt-1 truncate text-sm font-medium text-white">
                      {node.name}
                    </h4>
                  </div>
                </div>

                <ArrowUpRight
                  size={15}
                  className="shrink-0 text-white/25 transition duration-300 group-hover/node:text-cyan-200"
                />
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span
                  className={`rounded-full border px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.22em] ${typeClass}`}
                >
                  {node.type}
                </span>

                <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.22em]">
                  <StatusDot status={node.status} />
                  <span className={statusClass.text}>{node.status}</span>
                </span>
              </div>

              <p className="mt-4 truncate text-sm text-white/55">{node.role}</p>
            </div>
          </motion.a>
        );
      })}
    </div>
  );
};

export default BuildDomainModule;