import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import NavBar from "../components/Navbar";
import BackgroundSystemFX from "../components/system/BackgroundSystemFX.jsx";
import StatusPill from "../components/system/StatusPill.jsx";
import SignalBars from "../components/system/SignalBars.jsx";
import BuildDomainModule from "../components/system/BuildDomainModule.jsx";

const modules = [
  {
    id: "01",
    title: "Build Domain",
    category: "Robotics",
    text: "System domains, routing layers, deployment zones, and external endpoints.",
  },
  {
    id: "02",
    title: "Core Direction",
    category: "Systems",
    text: "Projects are built to be both technically functional and visually intentional — not just software, but systems with identity.",
    expandedTitle: "BUILD PROTOCOL",
    expandedItems: [
      "System-first development (no isolated builds)",
      "Integration of software and physical systems",
      "Iterative cycle: build → test → refine",
      "Modular architecture for scalability",
      "Functional output with intentional design",
    ],
  },
  {
    id: "03",
    title: "Platform Purpose",
    category: "Tools",
    text: "LKNZMZD functions as a structured hub for experiments, projects, tools, and long-term robotics development under one evolving system.",
    expandedTitle: "SYSTEM PURPOSE",
    expandedItems: [
      "Build real-world engineering systems",
      "Integrate software, automation, and robotics",
      "Develop functional tools for practical use",
      "Document systems through continuous iteration",
      "Deliver outputs that work, not just concepts",
    ],
  },
  {
    id: "04",
    title: "Long-Range Vision",
    category: "Automation",
    text: "The long-term objective is to grow LKNZMZD into a recognizable engineering platform for robotics, internal tooling, and original automation products.",
    expandedTitle: "LONG-RANGE VISION",
    expandedItems: [
      "Expand into a robotics and automation ecosystem",
      "Integrate all modules into a unified system architecture",
      "Build scalable systems for real-world deployment",
      "Evolve from prototypes to operational platforms",
      "Develop intelligent, autonomous engineering systems",
    ],
  },
];

const filters = ["All", "Robotics", "Automation", "Tools", "Systems"];

const systemStats = [
  { label: "SYSTEM STATE", value: "ONLINE", accent: true },
  { label: "LAST UPDATE", value: "2h ago" },
  { label: "ACTIVE BUILD", value: "Observer v0.3" },
  { label: "PROCESS LOAD", value: "68%", progress: 68 },
];

const ExpandableModuleCard = ({ module, isExpanded, onToggle }) => {
  return (
    <motion.button
      type="button"
      layout
      onClick={onToggle}
      whileHover={{ y: -4, scale: 1.01 }}
      transition={{ duration: 0.22, ease: "easeOut" }}
      className="group relative block w-full overflow-hidden rounded-[24px] border border-white/10 bg-white/[0.04] p-6 text-left backdrop-blur-xl transition duration-300 hover:border-cyan-300/25"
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
              Module {module.id}
            </p>

            <h2 className="mt-4 text-2xl font-semibold tracking-tight text-white">
              {module.title}
            </h2>
          </div>

          <div className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] uppercase tracking-[0.22em] text-white/45">
            {isExpanded ? "Collapse" : "Expand"}
          </div>
        </div>

        <p className="mt-4 max-w-xl text-sm leading-6 text-white/65">
          {module.text}
        </p>

        <AnimatePresence initial={false}>
          {isExpanded && (
            <motion.div
              key={`expanded-${module.id}`}
              initial={{ opacity: 0, height: 0, y: 10 }}
              animate={{ opacity: 1, height: "auto", y: 0 }}
              exit={{ opacity: 0, height: 0, y: 6 }}
              transition={{ duration: 0.35, ease: "easeInOut" }}
              className="overflow-hidden"
            >
              <div className="mt-5 border-t border-white/10 pt-5">
                {module.id === "01" ? (
                  <BuildDomainModule />
                ) : (
                  <div className="rounded-2xl border border-white/10 bg-black/30 p-4">
                    <p className="text-xs uppercase tracking-[0.24em] text-cyan-300/70">
                      {module.expandedTitle}
                    </p>

                    <div className="mt-4 space-y-3">
                      {module.expandedItems.map((item, index) => (
                        <div
                          key={index}
                          className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-3"
                        >
                          <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-300 shadow-[0_0_8px_rgba(103,232,249,0.9)]" />
                          <p className="text-sm leading-6 text-white/70">{item}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.button>
  );
};

const AboutPage = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [expandedModule, setExpandedModule] = useState(null);

  const filteredModules = useMemo(() => {
    if (activeFilter === "All") return modules;
    return modules.filter((module) => module.category === activeFilter);
  }, [activeFilter]);

  const toggleModule = (id) => {
    setExpandedModule((prev) => (prev === id ? null : id));
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-black text-white">
      <BackgroundSystemFX />
      <NavBar />

      <section className="relative z-10 px-6 pb-20 pt-28 md:px-10 md:pt-32">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mb-8 flex flex-wrap items-center justify-between gap-4"
          >
            <div className="flex items-center gap-4">
              <div className="h-px w-12 bg-cyan-300/70" />
              <p className="text-xs uppercase tracking-[0.35em] text-cyan-300/75">
                LKNZMZD / SYSTEM PROFILE
              </p>
            </div>

            <div className="flex items-center gap-4">
              <SignalBars />
              <StatusPill label="ACTIVE" />
            </div>
          </motion.div>

          <div className="grid items-start gap-8 lg:grid-cols-[1.15fr_0.85fr]">
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
            >
              <p className="text-sm uppercase tracking-[0.3em] text-white/35">
                ENGINEERING / ROBOTICS / SYSTEMS
              </p>

              <h1 className="mt-5 max-w-4xl text-5xl font-semibold leading-none tracking-tight md:text-7xl">
                Built as a system
                <span className="block bg-gradient-to-r from-cyan-300 via-white to-violet-300 bg-clip-text text-transparent">
                  Not just projects
                </span>
              </h1>

              <p className="mt-8 max-w-2xl text-base leading-7 text-white/65 md:text-lg">
                LKNZMZD is a personal engineering system focused on robotics,
                automation, tools, and software that connect code with real
                physical execution. The objective is not just to build projects,
                but to build a recognizable system language around them.
              </p>

              <div className="mt-10 flex flex-wrap gap-3">
                {filters.map((item) => {
                  const isActive = activeFilter === item;

                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setActiveFilter(item)}
                      className={`group relative overflow-hidden rounded-full px-4 py-2 text-sm backdrop-blur transition duration-300 ${
                        isActive
                          ? "border border-cyan-300/40 bg-cyan-400/10 text-cyan-200 shadow-[0_0_20px_rgba(34,211,238,0.18)]"
                          : "border border-white/10 bg-white/5 text-white/70 hover:border-cyan-300/25 hover:bg-white/10"
                      }`}
                    >
                      <span className="relative z-10">{item}</span>
                      {isActive && (
                        <span className="absolute inset-0 rounded-full bg-cyan-400/10 blur-md" />
                      )}
                    </button>
                  );
                })}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative max-w-[520px] rounded-[24px] border border-white/10 bg-white/[0.05] p-4 backdrop-blur-xl"
            >
              <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/70 to-transparent" />

              <div className="mb-5 flex items-center justify-between">
                <p className="text-xs uppercase tracking-[0.3em] text-white/35">
                  SYSTEM STATUS
                </p>
                <StatusPill label="ONLINE" />
              </div>

              <div className="space-y-2">
                {systemStats.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-white/10 bg-black/35 p-3 transition duration-300 hover:border-cyan-300/20 hover:bg-black/45"
                  >
                    <p className="text-xs uppercase tracking-[0.22em] text-white/35">
                      {item.label}
                    </p>

                    <div className="mt-2 flex items-center gap-2">
                      <p
                        className={`text-base font-medium ${
                          item.accent ? "text-cyan-300" : "text-white"
                        }`}
                      >
                        {item.value}
                      </p>

                      {item.accent && (
                        <span className="h-2.5 w-2.5 rounded-full bg-cyan-300 shadow-[0_0_12px_rgba(103,232,249,0.9)] animate-pulse" />
                      )}
                    </div>

                    {typeof item.progress === "number" && (
                      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-cyan-300 to-violet-300 transition-all duration-700"
                          style={{ width: `${item.progress}%` }}
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          <motion.div layout className="mt-16 grid gap-6 md:grid-cols-2">
            <AnimatePresence mode="popLayout">
              {filteredModules.map((module, index) => {
                const isExpanded = expandedModule === module.id;

                return (
                  <motion.div
                    layout
                    key={module.id}
                    initial={{ opacity: 0, y: 22 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 12 }}
                    transition={{ duration: 0.45, delay: index * 0.05 }}
                  >
                    <ExpandableModuleCard
                      module={module}
                      isExpanded={isExpanded}
                      onToggle={() => toggleModule(module.id)}
                    />
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </main>
  );
};

export default AboutPage;