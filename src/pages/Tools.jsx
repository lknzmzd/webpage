import { Link } from "react-router-dom";
import NavBar from "../components/Navbar";

const tools = [
  {
    id: "TL-01",
    title: "Robot Log Parser",
    slug: "robot-log-parser",
    status: "Live",
    type: "Log Processing / Automation",
    env: "Warehouse Robotics",
    lastUpdate: "2026-03-23 14:32",
    outputFlow: [
      "AI Monitor (operational monitoring)",
      "Incident Classifier (downstream processing)",
    ],
    description:
      "Converts raw warehouse robot incident logs into standardized TSV format for Feishu. Includes rule-based classification, validation, and assisted correction for unmatched cases.",
  },
  
  {
    id: "TL-02",
    title: "Instagram AI Manager",
    slug: "instagram-ai-manager",
    status: "Active",
    type: "Content Automation / AI",
    env: "Social Media System",
    outputFlow: [
      "generates captions and prompts",
      "creates media assets",
      "uploads to storage",
      "publishes via Instagram API",
    ],
    description:
      "Automated content generation and publishing pipeline for Instagram using AI, media processing, storage handling, and API-based deployment.",
  },

  {
    id: "TL-03",
    title: "Incident Classifier",
    slug: "incident-classifier",
    status: "Planned",
    type: "Incident Processing / Operations",
    env: "Internal Workflow Layer",
    outputFlow: [
      "receives structured incident data",
      "drives downstream workflow logic",
    ],
    description:
      "Future internal utility for categorizing robot incidents and improving operational workflows.",
  },
];

const Tools = () => {
  return (
    <main className="min-h-screen bg-black px-6 py-24 text-white md:px-10">
      <NavBar />

      <div className="mx-auto max-w-6xl">
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="mb-3 text-sm uppercase tracking-[0.22em] text-white/45">
              LKNZMZD / System / Tooling
            </p>

            <h1 className="text-4xl font-bold uppercase tracking-[0.08em] md:text-6xl">
              System Layer — Tooling
            </h1>

            <p className="mt-6 max-w-3xl text-base leading-7 text-white/70 md:text-lg">
              Operational utilities developed for robotics, automation,
              debugging, and system-level workflows.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 text-[11px] uppercase tracking-[0.18em] text-white/50 backdrop-blur-sm">
            <div className="mb-2">
              <span className="text-white/28">System State:</span> Active
            </div>
            <div>
              <span className="text-white/28">Tooling Layer:</span> Operational
            </div>
          </div>
        </div>

        <section className="mb-8 rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm md:p-8">
          <p className="mb-3 text-xs uppercase tracking-[0.22em] text-white/40">
            System Context
          </p>

          <p className="max-w-4xl text-sm leading-7 text-white/72 md:text-base">
            These tools are not standalone products. They are internal
            components of a broader engineering system built to support robotics
            operations, process real-world incident data, automate workflows,
            and strengthen practical system output.
          </p>
        </section>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {tools.map((tool) => {
            const isLive = tool.status === "Live";
            const isActive = tool.status === "Active";

            return (
              <div
                key={tool.slug}
                className={`group rounded-2xl p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-[2px] ${
                  isLive
                    ? "border border-green-400/20 bg-gradient-to-b from-green-500/[0.07] to-white/[0.04] hover:border-green-300/30 hover:shadow-[0_0_45px_rgba(74,222,128,0.10)]"
                    : isActive
                    ? "border border-purple-400/20 bg-gradient-to-b from-purple-500/[0.07] to-white/[0.04] hover:border-purple-300/30 hover:shadow-[0_0_45px_rgba(168,85,247,0.12)]"
                    : "border border-white/10 bg-white/[0.04] hover:border-white/25 hover:bg-white/[0.07] hover:shadow-[0_0_40px_rgba(255,255,255,0.08)]"
                }`}
              >
                <div className="mb-5 flex items-start justify-between gap-4">
                  <div>
                    <p className="mb-2 text-[11px] uppercase tracking-[0.22em] text-white/35">
                      Module ID / {tool.id}
                    </p>
                    <h2 className="text-2xl font-semibold leading-tight">
                      {tool.title}
                    </h2>
                  </div>

                  <span
                    className={`rounded-full px-3 py-1 text-[11px] font-medium uppercase tracking-[0.16em] ${
                      isLive
                        ? "border border-green-400/20 bg-green-500/10 text-green-300"
                        : isActive
                        ? "border border-purple-400/20 bg-purple-500/10 text-purple-300"
                        : "border border-white/10 bg-white/5 text-white/50"
                    }`}
                  >
                    {tool.status}
                  </span>
                </div>

                <p className="mb-5 text-sm leading-6 text-white/65">
                  {tool.description}
                </p>

                <div className="mb-6 space-y-2 border-t border-white/8 pt-4 text-[11px] uppercase tracking-[0.14em] text-white/42">
                  <div>
                    <span className="text-white/28">Status:</span> {tool.status}
                  </div>

                  <div>
                    <span className="text-white/28">Type:</span> {tool.type}
                  </div>

                  <div>
                    <span className="text-white/28">Env:</span> {tool.env}
                  </div>

                  {isLive && tool.lastUpdate && (
                    <div>
                      <span className="text-white/28">Last Update:</span>{" "}
                      {tool.lastUpdate}
                    </div>
                  )}

                  <div className="pt-1">
                    <span className="text-white/28">Output Flow:</span>
                    <div className="mt-2 space-y-1 text-white/50 normal-case tracking-normal">
                      {tool.outputFlow.map((item, index) => (
                        <div key={index}>→ {item}</div>
                      ))}
                    </div>
                  </div>
                </div>

                {(isLive || isActive) ? (
                  <Link
                    to={`/tools/${tool.slug}`}
                    className="inline-flex items-center rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-white transition-all duration-300 hover:border-white/30 hover:bg-white/10 hover:shadow-[0_0_18px_rgba(255,255,255,0.08)]"
                  >
                    Launch Module
                  </Link>
                ) : (
                  <span className="inline-flex items-center rounded-full border border-white/10 px-4 py-2 text-sm font-medium text-white/40">
                    Planned Module
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
};

export default Tools;