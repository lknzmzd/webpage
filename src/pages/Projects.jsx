import { Link } from "react-router-dom";
import NavBar from "../components/Navbar";

const projectModules = [
  {
    id: "PL-01",
    title: "Observer",
    type: "Robotic System / Art + Motion",
    systemType: "PHYSICAL",
    status: "ACTIVE DEVELOPMENT",
    priority: "CORE",
    env: "Physical / Embedded",
    systemPosition: "Physical execution layer of LKNZMZD",
    role: "Transforms control signals into expressive mechanical motion systems.",
    description:
      "A kinetic robotic eye system focused on motion, presence, and mechanical expression. Built through servo-driven movement, embedded control, fabrication, and visual design.",
    input: ["control commands", "motion parameters", "interaction triggers"],
    processing: [
      "servo control logic",
      "motion coordination",
      "state synchronization",
      "real-time actuation control",
    ],
    output: ["physical motion", "visual response", "interaction feedback"],
    inputSource: ["TL-01 / Log Parser"],
    outputTarget: ["PL-05 / AI Monitor"],
    feedbackLoop: [
      "system state return",
      "continuous monitoring and refinement",
    ],
    link: "/projects/observer",
    cta: "Open Module",
    featured: true,
    secondaryCore: false,
  },
  {
    id: "PL-02",
    title: "InMoov",
    subtitle: "Humanoid Platform",
    type: "Humanoid Robotic System",
    systemType: "PHYSICAL",
    status: "ACTIVE DEVELOPMENT",
    priority: "CORE",
    env: "Embedded / Control System",
    systemPosition: "Humanoid control layer of LKNZMZD",
    role: "Implements humanoid motion, coordination, and interaction capabilities.",
    description:
      "A modular humanoid robotics platform focused on motion control, mechanical coordination, and long-range system integration. Developed as a real engineering build combining electronics, structure, and control logic.",
    input: ["control commands", "sensor data", "joint-state inputs"],
    processing: [
      "multi-servo coordination",
      "joint kinematics control",
      "synchronized motion planning",
    ],
    output: [
      "humanoid movement",
      "mechanical coordination",
      "interaction capability",
    ],
    inputSource: ["embedded control systems", "onboard sensor inputs"],
    outputTarget: ["PL-05 / AI Monitor"],
    feedbackLoop: ["motion state return", "control refinement"],
    link: "/projects/inmoov",
    cta: "Open Module",
    featured: false,
    secondaryCore: true,
  },
  {
    id: "PL-03",
    title: "Compact Robot System",
    subtitle: "Mochi Concept",
    type: "Compact Interactive Robotics System",
    systemType: "PHYSICAL",
    status: "PROTOTYPE",
    priority: "EXPERIMENTAL",
    env: "Embedded / Interactive",
    systemPosition: "Interactive behavior layer of LKNZMZD",
    role:
      "Explores responsive behavior, interaction feedback, and minimal-form robotic expression.",
    description:
      "A compact expressive robot concept focused on interaction, feedback, and minimal form-factor robotics. Designed as an experimental platform for behavior, responsiveness, and physical personality.",
    input: ["touch signals", "sensor triggers", "interaction states"],
    processing: [
      "behavior control logic",
      "response coordination",
      "interaction-state synchronization",
    ],
    output: [
      "physical movement",
      "expressive feedback",
      "interaction response signals",
    ],
    inputSource: ["internal interaction inputs"],
    outputTarget: ["PL-05 / AI Monitor"],
    feedbackLoop: ["interaction state return", "behavior refinement"],
    link: "/projects/compact-robot",
    cta: "Open Module",
    featured: false,
    secondaryCore: false,
  },
  {
    id: "PL-04",
    title: "Smart Chess Board",
    subtitle: "Interactive Board System",
    type: "Interactive Embedded Board System",
    systemType: "PHYSICAL",
    status: "PROTOTYPE",
    priority: "EXPERIMENTAL",
    env: "Embedded / Interactive",
    systemPosition: "Interactive board interface layer of LKNZMZD",
    role:
      "Transforms piece placement and board interaction into responsive visual and logical system behavior.",
    description:
      "An interactive embedded chess board focused on square-state sensing, board-level feedback, and responsive game interaction. Built as a physical computing system combining sensors, LEDs, embedded logic, and interface design.",
    input: [
      "piece placement signals",
      "square-state inputs",
      "game interaction commands",
    ],
    processing: [
      "square-state detection",
      "move interpretation logic",
      "LED response coordination",
    ],
    output: [
      "board illumination feedback",
      "move-state visualization",
      "interactive game response",
    ],
    inputSource: ["onboard sensor grid", "embedded control logic"],
    outputTarget: ["interactive board response", "PL-05 / AI Monitor"],
    feedbackLoop: ["board state return", "interaction response tuning"],
    link: "/projects/smart-chess-board",
    cta: "Open Module",
    featured: false,
    secondaryCore: false,
  },
  {
    id: "PL-05",
    title: "AI Monitor",
    type: "Software System",
    systemType: "SOFTWARE",
    status: "PLANNED",
    priority: "SUPPORT",
    env: "Warehouse Robotics",
    systemPosition: "Operational intelligence layer of LKNZMZD",
    role:
      "Transforms operational data into actionable system-level insights and monitoring signals.",
    description:
      "A future monitoring and analysis system for warehouse robotics, designed to surface issues, improve visibility, and support smarter incident tracking and operational awareness.",
    input: ["robot data streams", "incident events", "system-state signals"],
    processing: [
      "state analysis logic",
      "event classification",
      "alert-state evaluation",
    ],
    output: ["issue visibility", "monitoring insights", "system alerts"],
    inputSource: ["TL-01 / Log Parser"],
    outputTarget: ["PL-01 / Observer (execution layer)"],
    feedbackLoop: ["returned system-state intake", "continuous monitoring loop"],
    link: "/projects",
    cta: "Planned Module",
    featured: false,
    secondaryCore: false,
  },
];

const getStatusClasses = (status) => {
  if (status === "LIVE") {
    return "bg-green-500/12 text-green-300 border border-green-500/10";
  }

  if (status === "ACTIVE DEVELOPMENT") {
    return "bg-yellow-500/12 text-yellow-300 border border-yellow-500/10";
  }

  if (status === "PROTOTYPE") {
    return "bg-purple-500/12 text-purple-300 border border-purple-500/10";
  }

  return "bg-white/8 text-white/60 border border-white/10";
};

const getPriorityClasses = (priority) => {
  if (priority === "CORE") {
    return "bg-cyan-500/12 text-cyan-300 border border-cyan-500/10";
  }

  if (priority === "SUPPORT") {
    return "bg-blue-500/12 text-blue-300 border border-blue-500/10";
  }

  if (priority === "EXPERIMENTAL") {
    return "bg-purple-500/12 text-purple-300 border border-purple-500/10";
  }

  return "bg-white/8 text-white/60 border border-white/10";
};

const getSystemTypeClasses = (systemType) => {
  if (systemType === "PHYSICAL") {
    return "bg-orange-500/12 text-orange-300 border border-orange-500/10";
  }

  if (systemType === "SOFTWARE") {
    return "bg-blue-500/16 text-blue-200 border border-blue-400/15";
  }

  return "bg-white/8 text-white/60 border border-white/10";
};

const getCardClasses = (featured, secondaryCore) => {
  if (featured) {
    return "rounded-3xl border border-cyan-400/12 bg-gradient-to-br from-white/5 to-cyan-500/[0.035] p-5 shadow-[0_0_32px_rgba(34,211,238,0.045)] backdrop-blur-sm transition duration-300 hover:border-cyan-300/18 hover:bg-white/[0.065] md:p-6";
  }

  if (secondaryCore) {
    return "rounded-3xl border border-white/10 bg-white/[0.055] p-5 shadow-[0_0_18px_rgba(255,255,255,0.02)] backdrop-blur-sm transition duration-300 hover:border-white/14 hover:bg-white/[0.07] md:p-6";
  }

  return "rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm transition duration-300 hover:border-white/12 hover:bg-white/[0.065] md:p-6";
};

const InlineList = ({ items }) => <span>{items.join(", ")}</span>;

const Projects = () => {
  return (
    <main className="min-h-screen bg-black px-6 py-24 text-white md:px-10">
      <NavBar />

      <div className="mx-auto max-w-6xl">
        <section className="mb-14">
          <p className="mb-3 text-sm uppercase tracking-[0.22em] text-white/45">
            LKNZMZD / Project Layer
          </p>

          <h1 className="text-4xl font-bold md:text-6xl">PROJECT LAYER</h1>

          <div className="mt-5 flex flex-wrap gap-3">
            <span className="rounded-full border border-cyan-500/12 bg-cyan-500/8 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-cyan-200">
              System Architecture: Active (Operational)
            </span>
            <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-white/70">
              Execution Mode: Physical + Software
            </span>
          </div>

          <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4">
            <p className="text-xs uppercase tracking-[0.18em] text-white/40">
              System Description
            </p>
            <p className="mt-2 max-w-4xl text-sm leading-7 text-white/70 md:text-base">
              A hybrid engineering system combining physical robotics,
              operational tooling, and software intelligence into a unified
              architecture.
            </p>
          </div>

          <p className="mt-6 max-w-3xl text-base leading-7 text-white/70 md:text-lg">
            Execution layer of the LKNZMZD system, where robotics, tools, and
            experimental systems operate, evolve, and connect into a broader
            engineering architecture.
          </p>
        </section>

        <section className="mb-14 rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm md:p-6">
          <p className="text-xs uppercase tracking-[0.2em] text-white/40">
            Project Flow
          </p>

          <div className="mt-4 grid gap-3 md:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-black/30 p-4">
              <p className="text-sm font-medium text-white">Tooling Layer</p>
              <p className="mt-2 text-sm leading-6 text-white/60">
                Internal utilities and operational modules that structure,
                validate, and support system execution.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-black/30 p-4">
              <p className="text-sm font-medium text-white">Project Layer</p>
              <p className="mt-2 text-sm leading-6 text-white/60">
                Physical and software systems where engineering logic becomes
                active builds, control systems, and real-world outputs.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-black/30 p-4">
              <p className="text-sm font-medium text-white">
                Communication Layer
              </p>
              <p className="mt-2 text-sm leading-6 text-white/60">
                Public-facing exposure of systems, progress, experiments, and
                engineering identity through structured presentation.
              </p>
            </div>
          </div>
        </section>

        <section className="mb-14 rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm md:p-6">
          <p className="text-xs uppercase tracking-[0.2em] text-white/40">
            System Flow
          </p>

          <div className="mt-4 grid gap-3 md:grid-cols-4">
            <div className="rounded-2xl border border-white/10 bg-black/30 p-4">
              <p className="text-sm font-medium text-white">INPUT LAYER</p>
              <p className="mt-2 text-sm leading-6 text-white/60">
                TL-01 structures operational incident data.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-black/30 p-4">
              <p className="text-sm font-medium text-white">PROCESSING LAYER</p>
              <p className="mt-2 text-sm leading-6 text-white/60">
                Project modules transform input into system logic and motion.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-black/30 p-4">
              <p className="text-sm font-medium text-white">EXECUTION LAYER</p>
              <p className="mt-2 text-sm leading-6 text-white/60">
                Robotics systems generate physical behavior and response.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-black/30 p-4">
              <p className="text-sm font-medium text-white">FEEDBACK LAYER</p>
              <p className="mt-2 text-sm leading-6 text-white/60">
                Monitoring and communication layers surface state, signals, and
                refinement loops.
              </p>
            </div>
          </div>
        </section>

        <section className="grid gap-4">
          {projectModules.map((module) => (
            <article
              key={module.id}
              className={getCardClasses(module.featured, module.secondaryCore)}
            >
              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                  <div className="max-w-3xl">
                    <p className="text-xs uppercase tracking-[0.2em] text-white/40">
                      Module ID: {module.id}
                    </p>

                    <h2 className="mt-2 text-2xl font-semibold md:text-3xl">
                      {module.title}
                      {module.subtitle ? (
                        <span className="ml-2 text-white/45">
                          / {module.subtitle}
                        </span>
                      ) : null}
                    </h2>

                    <p className="mt-3 text-sm leading-7 text-white/65 md:text-base">
                      {module.description}
                    </p>
                  </div>

                  <div className="flex flex-col items-start gap-3 md:items-end">
                    <span
                      className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] ${getStatusClasses(
                        module.status
                      )}`}
                    >
                      {module.status}
                    </span>

                    <Link
                      to={module.link}
                      className="inline-flex items-center rounded-full border border-white/10 px-4 py-2 text-sm font-medium text-white transition hover:border-white/16 hover:bg-white/8"
                    >
                      {module.cta}
                    </Link>
                  </div>
                </div>

                <div className="rounded-2xl border border-white/10 bg-black/30 px-4 py-3">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-white/75">
                    <span>{module.type}</span>
                    <span className="text-white/25">•</span>

                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.12em] ${getSystemTypeClasses(
                        module.systemType
                      )}`}
                    >
                      {module.systemType}
                    </span>

                    <span className="text-white/25">•</span>
                    <span>Project</span>
                    <span className="text-white/25">•</span>
                    <span>{module.env}</span>
                    <span className="text-white/25">•</span>

                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.12em] ${getPriorityClasses(
                        module.priority
                      )}`}
                    >
                      {module.priority}
                    </span>
                  </div>
                </div>

                <div className="rounded-2xl border border-white/10 bg-black/30 px-4 py-3">
                  <p className="text-xs uppercase tracking-[0.18em] text-white/40">
                    System
                  </p>
                  <p className="mt-2 text-sm leading-6 text-white/70">
                    {module.role} — {module.systemPosition}.
                  </p>
                </div>

                <div className="grid gap-3 md:grid-cols-3">
                  <div className="rounded-2xl border border-white/10 bg-black/30 p-3.5">
                    <p className="text-xs uppercase tracking-[0.18em] text-white/40">
                      Input
                    </p>
                    <div className="mt-2 space-y-1">
                      {module.input.map((item) => (
                        <p key={item} className="text-sm leading-5 text-white/68">
                          → {item}
                        </p>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-black/30 p-3.5">
                    <p className="text-xs uppercase tracking-[0.18em] text-white/40">
                      Processing
                    </p>
                    <div className="mt-2 space-y-1">
                      {module.processing.map((item) => (
                        <p key={item} className="text-sm leading-5 text-white/68">
                          → {item}
                        </p>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-black/30 p-3.5">
                    <p className="text-xs uppercase tracking-[0.18em] text-white/40">
                      Output
                    </p>
                    <div className="mt-2 space-y-1">
                      {module.output.map((item) => (
                        <p key={item} className="text-sm leading-5 text-white/68">
                          → {item}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-white/10 bg-black/30 px-4 py-3">
                  <p className="text-xs uppercase tracking-[0.18em] text-white/40">
                    System Flow
                  </p>

                  <div className="mt-2 space-y-1.5 text-sm leading-6 text-white/70">
                    <p>
                      <span className="text-white/38">Input → </span>
                      <InlineList items={module.inputSource} />
                    </p>
                    <p>
                      <span className="text-white/38">Output → </span>
                      <InlineList items={module.outputTarget} />
                    </p>
                    <p>
                      <span className="text-white/38">Feedback → </span>
                      <InlineList items={module.feedbackLoop} />
                    </p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
};

export default Projects;