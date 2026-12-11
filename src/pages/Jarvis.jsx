
import { Link } from "react-router-dom";
import NavBar from "../components/Navbar";
import ProjectIntro from "../components/ProjectIntro";

const capabilities = [
  {
    number: "01",
    title: "Context-Aware Intelligence",
    description:
      "A reasoning layer designed to combine operator instructions, available skills and stored context. Optional OpenAI integration extends the local operator experience.",
  },
  {
    number: "02",
    title: "Semantic Memory",
    description:
      "A local memory system designed to store and retrieve relevant information using similarity-based search.",
  },
  {
    number: "03",
    title: "Task Planning",
    description:
      "A structured planning engine that breaks operator requests into individual steps and routes them toward available actions.",
  },
  {
    number: "04",
    title: "Modular Skill Registry",
    description:
      "A discoverable skill architecture that allows the system to organize and extend its available capabilities.",
  },
  {
    number: "05",
    title: "Operator Dashboard",
    description:
      "A centralized interface for system health, memory, available skills, jobs and approval workflows.",
  },
  {
    number: "06",
    title: "Local-First Operation",
    description:
      "An offline operator mode that remains available without cloud AI credentials, supported by local storage and diagnostic tools.",
  },
];

const architecture = [
  {
    number: "01",
    title: "Operator Interface",
    description: "Text interface and web-based operator console",
    file: "launcher.py / dashboard.py",
  },
  {
    number: "02",
    title: "Intelligence Layer",
    description: "Context construction and optional cloud reasoning",
    file: "agent_brain.py",
  },
  {
    number: "03",
    title: "Planning Engine",
    description: "Structured task decomposition",
    file: "planner.py",
  },
  {
    number: "04",
    title: "Action Router",
    description: "Routes planned steps to available capabilities",
    file: "router.py",
  },
  {
    number: "05",
    title: "Skill Registry",
    description: "Modular capability discovery",
    file: "skill_registry.py",
  },
];

const technologies = [
  "Python",
  "Flask",
  "OpenAI SDK",
  "Pydantic",
  "NumPy",
  "HTTPX",
  "WebSockets",
  "JSON Storage",
  "REST APIs",
  "Semantic Search",
];

const roadmap = [
  {
    title: "Core Operator Architecture",
    description:
      "Modular planning, routing, skill discovery and local persistence.",
    status: "Implemented",
  },
  {
    title: "Intelligence & Memory",
    description:
      "Context-aware reasoning, semantic memory and optional OpenAI integration.",
    status: "Implemented",
  },
  {
    title: "Operator Console",
    description:
      "Dashboard interfaces, health monitoring, jobs and approval management.",
    status: "Implemented",
  },
  {
    title: "Local Language Models",
    description:
      "Explore independent local inference using Ollama or llama.cpp.",
    status: "Planned",
  },
  {
    title: "Real-Time Voice Interaction",
    description:
      "Explore streaming speech recognition and speech synthesis.",
    status: "Planned",
  },
  {
    title: "Controlled Digital Automation",
    description:
      "Explore browser automation and permission-based desktop interaction.",
    status: "Planned",
  },
];

const SectionHeading = ({ label, title, description }) => (
  <div className="mb-8">
    <p className="mb-3 text-xs font-medium uppercase tracking-[0.3em] text-[#d4ff00]">
      {label}
    </p>

    <h2 className="text-4xl font-bold">
      {title}
    </h2>

    {description && (
      <p className="mt-4 max-w-3xl text-sm leading-7 text-white/55 md:text-base">
        {description}
      </p>
    )}
  </div>
);

const Jarvis = () => {
  return (
    <main className="min-h-screen bg-black text-white">
      <NavBar />

      <ProjectIntro
        category="Artificial Intelligence"
        title="JARVIS"
        subtitle="Personal AI & Automation System"
        description="An independent experimental AI operator system exploring context-aware intelligence, structured task planning, persistent memory and modular digital automation through a local-first software architecture."
        image="/img/projects/jarvis.png"
        status="Prototype"
        imagePosition="center"
      />

      <div className="mx-auto max-w-6xl px-6 pb-16 pt-8 md:px-12">
        <p className="mb-6 text-xs text-white/40">
          Original conceptual artwork · Not a live application screenshot
        </p>

        {/* Project facts */}
        <section className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
          {[
            ["Development", "Prototype"],
            ["Core Generation", "V10"],
            ["Architecture", "Local-First"],
            ["Primary Language", "Python"],
          ].map(([label, value]) => (
            <div
              key={label}
              className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 md:p-7"
            >
              <p className="text-xs uppercase tracking-wider text-white/40">
                {label}
              </p>

              <p className="mt-3 text-xl font-bold md:text-2xl">
                {value}
              </p>
            </div>
          ))}
        </section>

        {/* Overview */}
        <section className="mt-20">
          <SectionHeading
            label="01 / Project Overview"
            title="Beyond conversation."
            description="JARVIS explores how an AI assistant can evolve from a conversational interface into a structured operator environment with memory, planning and extensible capabilities."
          />

          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-8">
              <p className="mb-4 text-xs uppercase tracking-widest text-white/40">
                01 / The Problem
              </p>

              <h3 className="mb-4 text-2xl font-bold">
                Fragmented digital workflows.
              </h3>

              <p className="leading-8 text-white/55">
                Digital tasks frequently require switching between
                applications, managing information manually and
                repeating similar operations across disconnected
                tools.
              </p>
            </div>

            <div className="rounded-2xl border border-[#d4ff00]/20 bg-[#10120b] p-8">
              <p className="mb-4 text-xs uppercase tracking-widest text-[#d4ff00]">
                02 / The Approach
              </p>

              <h3 className="mb-4 text-2xl font-bold">
                One modular operator system.
              </h3>

              <p className="leading-8 text-white/55">
                JARVIS investigates a unified architecture connecting
                operator instructions, contextual reasoning, memory,
                task planning and modular software capabilities.
              </p>
            </div>
          </div>
        </section>

        {/* Capabilities */}
        <section className="mt-20">
          <SectionHeading
            label="02 / Engineering Capabilities"
            title="Core intelligence."
            description="The following modules are represented in the existing project architecture and documentation."
          />

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((item) => (
              <article
                key={item.number}
                className="rounded-2xl border border-white/10 bg-white/[0.04] p-7 transition hover:border-[#d4ff00]/40"
              >
                <span className="text-xs tracking-widest text-[#d4ff00]">
                  MODULE / {item.number}
                </span>

                <h3 className="mt-5 text-xl font-bold">
                  {item.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-white/55">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Architecture */}
        <section className="mt-20">
          <SectionHeading
            label="03 / System Architecture"
            title="Built in layers."
            description="A simplified conceptual representation of the modular software architecture."
          />

          <div className="rounded-2xl border border-white/10 bg-[#0b0b0b] p-5 md:p-10">

            <div className="mx-auto max-w-3xl">
              {architecture.map((layer, index) => (
                <div key={layer.number}>
                  <div className="flex items-center gap-5 rounded-2xl border border-white/10 bg-[#141414] p-5 md:p-6">

                    <div className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-[#d4ff00]/20 bg-[#d4ff00]/5 font-bold text-[#d4ff00]">
                      {layer.number}
                    </div>

                    <div className="min-w-0">
                      <h3 className="text-lg font-bold md:text-xl">
                        {layer.title}
                      </h3>

                      <p className="mt-1 text-sm text-white/50">
                        {layer.description}
                      </p>

                      <p className="mt-2 break-all font-mono text-xs text-[#d4ff00]/70">
                        {layer.file}
                      </p>
                    </div>
                  </div>

                  {index !== architecture.length - 1 && (
                    <div className="flex h-12 items-center justify-center text-xl text-[#d4ff00]/50">
                      ↓
                    </div>
                  )}
                </div>
              ))}

              <div className="mt-8 grid gap-4 md:grid-cols-2">
                <div className="rounded-2xl border border-[#d4ff00]/15 bg-[#10120b] p-6">
                  <p className="text-xs uppercase tracking-widest text-[#d4ff00]">
                    Supporting Layer
                  </p>

                  <h3 className="mt-3 text-lg font-bold">
                    Semantic Memory
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-white/50">
                    Searchable local context and stored information.
                  </p>
                </div>

                <div className="rounded-2xl border border-[#d4ff00]/15 bg-[#10120b] p-6">
                  <p className="text-xs uppercase tracking-widest text-[#d4ff00]">
                    Supporting Layer
                  </p>

                  <h3 className="mt-3 text-lg font-bold">
                    Persistent Storage
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-white/50">
                    Atomic JSON persistence and automatic backups.
                  </p>
                </div>
              </div>
            </div>

            <p className="mt-8 text-center text-xs text-white/30">
              Simplified architecture illustration · Not a complete runtime execution trace
            </p>
          </div>
        </section>

        {/* Operating modes */}
        <section className="mt-20">
          <SectionHeading
            label="04 / Operating Environment"
            title="Two intelligence modes."
          />

          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-8">
              <span className="text-xs uppercase tracking-widest text-[#d4ff00]">
                Mode / 01
              </span>

              <h3 className="mt-5 text-2xl font-bold">
                Local Operator
              </h3>

              <p className="mt-4 leading-8 text-white/55">
                Offline operator functionality, local memory,
                available skills and structured commands without
                requiring a cloud AI account.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-8">
              <span className="text-xs uppercase tracking-widest text-[#d4ff00]">
                Mode / 02
              </span>

              <h3 className="mt-5 text-2xl font-bold">
                Cloud-Assisted Intelligence
              </h3>

              <p className="mt-4 leading-8 text-white/55">
                Optional OpenAI integration for context-aware
                reasoning and conversational assistance when
                configured by the operator.
              </p>
            </div>
          </div>
        </section>

        {/* Technology */}
        <section className="mt-20">
          <SectionHeading
            label="05 / Technology Stack"
            title="Engineering foundation."
          />

          <div className="flex flex-wrap gap-3">
            {technologies.map((technology) => (
              <span
                key={technology}
                className="rounded-full border border-white/10 bg-white/[0.04] px-5 py-3 text-sm text-white/70 transition hover:border-[#d4ff00]/50 hover:text-[#d4ff00]"
              >
                {technology}
              </span>
            ))}
          </div>
        </section>

        {/* Roadmap */}
        <section className="mt-20">
          <SectionHeading
            label="06 / Development Roadmap"
            title="The next evolution."
            description="Existing architectural foundations and proposed research directions for future development."
          />

          <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04]">
            {roadmap.map((item, index) => (
              <div
                key={item.title}
                className="flex flex-col gap-5 border-b border-white/10 p-6 last:border-b-0 md:flex-row md:items-center md:justify-between md:p-8"
              >
                <div className="flex items-start gap-5">
                  <span className="mt-1 font-mono text-sm text-white/30">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div>
                    <h3 className="text-lg font-bold">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-sm leading-7 text-white/50">
                      {item.description}
                    </p>
                  </div>
                </div>

                <span
                  className={`w-fit shrink-0 rounded-full border px-4 py-2 text-xs ${
                    item.status === "Implemented"
                      ? "border-green-500/20 bg-green-500/10 text-green-400"
                      : "border-white/10 bg-white/5 text-white/50"
                  }`}
                >
                  ● {item.status}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Privacy */}
        <section className="mt-20 rounded-2xl border border-white/10 bg-white/[0.04] p-8 md:p-12">
          <p className="text-xs uppercase tracking-[0.3em] text-[#d4ff00]">
            07 / Research & Privacy
          </p>

          <h2 className="mt-5 text-3xl font-bold md:text-4xl">
            Experimental by design.
          </h2>

          <p className="mt-6 max-w-3xl text-sm leading-8 text-white/55 md:text-base">
            JARVIS is an independent research prototype and is not
            presented as a production-ready autonomous assistant.
            This public showcase describes its engineering direction
            without exposing private memory records, credentials,
            session data or internal configuration.
          </p>

          <p className="mt-4 max-w-3xl text-sm leading-8 text-white/55 md:text-base">
            Future automation capabilities are intended to be
            developed with explicit permissions, operator oversight
            and controlled execution boundaries.
          </p>
        </section>

        {/* Footer */}
        <section className="mt-20 border-t border-white/10 pt-10">
          <p className="text-xs uppercase tracking-[0.3em] text-white/40">
            Independent Engineering Project
          </p>

          <h2 className="mt-4 text-3xl font-bold">
            Designed & Developed by LKNZMZD.
          </h2>

          <Link
            to="/projects"
            className="mt-8 inline-flex rounded-full border border-white/20 px-6 py-3 text-sm transition hover:bg-[#d4ff00] hover:text-black"
          >
            ← Back to Projects
          </Link>
        </section>

      </div>
    </main>
  );
};

export default Jarvis;
