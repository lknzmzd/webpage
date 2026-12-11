
import { Link } from "react-router-dom";
import NavBar from "../components/Navbar";
import ProjectIntro from "../components/ProjectIntro";

const capabilities = [
  {
    number: "01",
    title: "Physical Board Architecture",
    description:
      "A custom physical chessboard with detailed chess pieces and a modular construction approach for future electronic integration.",
  },
  {
    number: "02",
    title: "Piece Detection",
    description:
      "Exploration of sensor-based detection systems for identifying occupied squares and tracking physical chess movements.",
  },
  {
    number: "03",
    title: "Interactive LED Feedback",
    description:
      "Research into integrated lighting systems for displaying possible moves, selected positions and interactive game feedback.",
  },
  {
    number: "04",
    title: "Embedded Control",
    description:
      "Development of an embedded software architecture connecting physical board inputs, electronic components and game-state processing.",
  },
  {
    number: "05",
    title: "Digital Game Integration",
    description:
      "Future synchronization between the physical chessboard and a digital chess interface for move tracking and game analysis.",
  },
  {
    number: "06",
    title: "Intelligent Chess Interaction",
    description:
      "Exploration of chess engine integration, interactive training, move recommendations and computer-assisted gameplay.",
  },
];

const technologies = [
  "3D Printing",
  "Embedded Systems",
  "Microcontrollers",
  "Sensor Integration",
  "LED Control",
  "Electronics",
  "Game Logic",
  "Chess Engines",
  "Rapid Prototyping",
];

const roadmap = [
  {
    phase: "Phase 01",
    title: "Physical Chessboard Construction",
    status: "Prototype Built",
    description:
      "Construction of the physical chessboard and detailed chess pieces as the foundation of the project.",
  },
  {
    phase: "Phase 02",
    title: "Electronic Architecture",
    status: "Research",
    description:
      "Evaluation of microcontrollers, sensor configurations, wiring requirements and power distribution.",
  },
  {
    phase: "Phase 03",
    title: "Piece Detection System",
    status: "Planned",
    description:
      "Development of reliable square-occupancy detection and physical move recognition.",
  },
  {
    phase: "Phase 04",
    title: "Interactive Lighting",
    status: "Planned",
    description:
      "Integration of LED-based visual feedback for selected squares, possible moves and game events.",
  },
  {
    phase: "Phase 05",
    title: "Digital Chess Engine",
    status: "Planned",
    description:
      "Connection of the embedded board to digital chess logic, game validation and computer-assisted gameplay.",
  },
  {
    phase: "Phase 06",
    title: "Intelligent Training Platform",
    status: "Research",
    description:
      "Exploration of interactive chess lessons, game analysis and intelligent move recommendations.",
  },
];

const SmartChessBoardPage = () => {
  return (
    <main className="min-h-screen bg-black text-white">
      <NavBar />

      <ProjectIntro
        category="Robotics"
        title="Smart Chess Board"
        subtitle="Interactive Embedded Board System"
        description="An experimental physical chessboard project exploring the integration of embedded electronics, sensor-based piece detection, interactive lighting and intelligent digital chess systems."
        image="/img/projects/smart-chess-board.png"
        status="Prototype"
        imagePosition="center"
      />

      <div className="mx-auto max-w-6xl px-6 pb-16 pt-8 md:px-12">

        {/* PROJECT METADATA */}
        <section className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">

          {[
            ["Category", "Robotics"],
            ["Status", "Prototype"],
            ["Platform", "Embedded System"],
            ["Type", "Physical Hardware"],
          ].map(([label, value]) => (
            <div
              key={label}
              className="rounded-xl border border-white/10 bg-white/[0.04] p-5"
            >

              <p className="text-[10px] uppercase tracking-[0.2em] text-white/40">
                {label}
              </p>

              <p className="mt-3 text-sm font-medium text-white">
                {value}
              </p>

            </div>
          ))}

        </section>

        {/* PROJECT OVERVIEW */}
        <section className="mt-20">

          <p className="text-xs uppercase tracking-[0.3em] text-[#d4ff00]">
            01 / Project Overview
          </p>

          <h2 className="mt-4 text-4xl font-bold">
            Where physical meets digital.
          </h2>

          <p className="mt-6 max-w-4xl leading-8 text-white/55">
            The Smart Chess Board project explores how a traditional
            physical chessboard can evolve into an interactive
            embedded system without losing the tactile experience
            of playing with real chess pieces.
          </p>

          <p className="mt-4 max-w-4xl leading-8 text-white/55">
            The project combines physical construction, electronics,
            embedded software and digital game logic within a
            single experimental development platform.
          </p>

          <p className="mt-4 max-w-4xl leading-8 text-white/55">
            Its long-term objective is to connect physical chess
            movements with digital game-state processing, visual
            feedback and intelligent gameplay assistance.
          </p>

        </section>

        {/* ENGINEERING SCOPE */}
        <section className="mt-20">

          <p className="text-xs uppercase tracking-[0.3em] text-[#d4ff00]">
            02 / Engineering Scope
          </p>

          <h2 className="mt-4 text-4xl font-bold">
            System development.
          </h2>

          <div className="mt-8 grid gap-5 md:grid-cols-2">

            {capabilities.map((item) => (
              <div
                key={item.number}
                className="rounded-2xl border border-white/10 bg-white/[0.04] p-7 transition hover:border-[#d4ff00]/30"
              >

                <span className="text-xs tracking-widest text-[#d4ff00]">
                  {item.number}
                </span>

                <h3 className="mt-4 text-xl font-bold">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-white/55">
                  {item.description}
                </p>

              </div>
            ))}

          </div>

        </section>

        {/* PHYSICAL PROTOTYPE */}
        <section className="mt-20">

          <p className="text-xs uppercase tracking-[0.3em] text-[#d4ff00]">
            03 / Physical Development
          </p>

          <h2 className="mt-4 text-4xl font-bold">
            Built in the real world.
          </h2>

          <p className="mt-5 max-w-3xl leading-7 text-white/55">
            Original development photography documenting the
            physical chessboard, detailed chess pieces and
            experimental development environment.
          </p>

          <div className="mt-8 grid items-center gap-8 rounded-2xl border border-white/10 bg-white/[0.03] p-5 md:grid-cols-2 md:p-8">

            <figure className="overflow-hidden rounded-xl border border-white/10 bg-black">

              <img
                src="/img/projects/smart-chess-board/prototype-01.png"
                alt="Original physical Smart Chess Board prototype"
                loading="lazy"
                className="max-h-[650px] w-full object-contain"
              />

              <figcaption className="border-t border-white/10 p-4 text-xs text-white/40">
                Original prototype photography — LKNZMZD Lab
              </figcaption>

            </figure>

            <div className="p-3">

              <span className="text-xs uppercase tracking-[0.2em] text-[#d4ff00]">
                Development Archive
              </span>

              <h3 className="mt-4 text-3xl font-bold">
                Physical chessboard prototype.
              </h3>

              <p className="mt-5 leading-8 text-white/55">
                The original prototype features a physical
                chessboard with detailed black and white chess
                pieces, providing a tangible foundation for
                future embedded-system development.
              </p>

              <p className="mt-4 leading-8 text-white/55">
                The physical construction serves as the starting
                point for experimentation with electronic
                components, sensing technologies and interactive
                game systems.
              </p>

              <div className="mt-8 space-y-4">

                {[
                  "Physical 8 × 8 chessboard",
                  "Detailed black and white chess pieces",
                  "Custom physical construction",
                  "Experimental development platform",
                  "Future electronic integration",
                  "Interactive chess research",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 border-b border-white/10 pb-4 text-sm text-white/70"
                  >

                    <span className="text-[#d4ff00]">→</span>
                    {item}

                  </div>
                ))}

              </div>

            </div>

          </div>

        </section>

        {/* PROPOSED SYSTEM ARCHITECTURE */}
        <section className="mt-20">

          <p className="text-xs uppercase tracking-[0.3em] text-[#d4ff00]">
            04 / System Architecture
          </p>

          <h2 className="mt-4 text-4xl font-bold">
            Connected hardware and software.
          </h2>

          <p className="mt-5 max-w-3xl leading-7 text-white/55">
            The proposed architecture connects physical chess
            movements to embedded processing and digital game
            logic, creating a feedback loop between the player
            and the board.
          </p>

          <div className="mt-8 grid gap-4 md:grid-cols-4">

            {[
              ["01", "Physical Board", "Chess pieces and player movements"],
              ["02", "Sensor Layer", "Square occupancy and move detection"],
              ["03", "Control Engine", "Embedded processing and chess logic"],
              ["04", "Feedback Layer", "LED indicators and digital interface"],
            ].map(([number, title, description]) => (
              <div
                key={number}
                className="rounded-xl border border-white/10 bg-white/[0.04] p-6"
              >

                <p className="text-xs tracking-widest text-[#d4ff00]">
                  {number} →
                </p>

                <h3 className="mt-4 text-lg font-bold">
                  {title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-white/50">
                  {description}
                </p>

              </div>
            ))}

          </div>

          <p className="mt-4 text-xs text-white/35">
            Proposed architecture — electronic and software
            integration remains under development.
          </p>

        </section>

        {/* TECHNOLOGY STACK */}
        <section className="mt-20">

          <p className="text-xs uppercase tracking-[0.3em] text-[#d4ff00]">
            05 / Technical Foundation
          </p>

          <h2 className="mt-4 text-4xl font-bold">
            Technology stack.
          </h2>

          <p className="mt-5 text-sm leading-7 text-white/50">
            Physical construction and proposed technologies
            for future system development.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">

            {technologies.map((technology) => (
              <span
                key={technology}
                className="rounded-full border border-white/10 bg-white/[0.05] px-5 py-3 text-sm text-white/70"
              >
                {technology}
              </span>
            ))}

          </div>

        </section>

        {/* DEVELOPMENT ROADMAP */}
        <section className="mt-20">

          <p className="text-xs uppercase tracking-[0.3em] text-[#d4ff00]">
            06 / Development Roadmap
          </p>

          <h2 className="mt-4 text-4xl font-bold">
            Project evolution.
          </h2>

          <div className="mt-8 space-y-4">

            {roadmap.map((item) => (
              <div
                key={item.phase}
                className="rounded-xl border border-white/10 bg-white/[0.04] p-6"
              >

                <div className="flex flex-wrap items-center justify-between gap-4">

                  <span className="text-xs uppercase tracking-widest text-[#d4ff00]">
                    {item.phase}
                  </span>

                  <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/60">
                    {item.status}
                  </span>

                </div>

                <h3 className="mt-4 text-xl font-bold">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-white/55">
                  {item.description}
                </p>

              </div>
            ))}

          </div>

        </section>

        {/* FUTURE DIRECTION */}
        <section className="mt-20 rounded-2xl border border-white/10 bg-white/[0.04] p-8 md:p-12">

          <p className="text-xs uppercase tracking-[0.3em] text-[#d4ff00]">
            07 / Future Direction
          </p>

          <h2 className="mt-5 text-4xl font-black md:text-5xl">
            Beyond the board<span className="text-[#d4ff00]">.</span>
          </h2>

          <p className="mt-5 max-w-3xl leading-8 text-white/55">
            The long-term vision is to develop an intelligent
            physical chess platform that preserves traditional
            gameplay while introducing digital analysis,
            interactive feedback and computer-assisted learning.
          </p>

          <p className="mt-4 max-w-3xl leading-8 text-white/55">
            The project provides an opportunity to investigate
            the intersection of embedded electronics, physical
            interfaces, intelligent software and interactive
            product development.
          </p>

          <Link
            to="/projects"
            className="mt-8 inline-flex rounded-xl bg-[#d4ff00] px-6 py-4 text-sm font-bold text-black transition hover:bg-white"
          >
            Explore LKNZMZD Projects ↗
          </Link>

        </section>

        {/* FOOTER */}
        <footer className="mt-20 flex flex-wrap items-center justify-between gap-5 border-t border-white/10 pt-8">

          <p className="text-xs text-white/35">
            LKNZMZD — Independent Engineering & Digital Systems
          </p>

          <Link
            to="/projects"
            className="text-sm text-[#d4ff00] transition hover:text-white"
          >
            ← All Projects
          </Link>

        </footer>

      </div>
    </main>
  );
};

export default SmartChessBoardPage;
