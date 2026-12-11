
import { Link } from "react-router-dom";
import NavBar from "../components/Navbar";
import ProjectIntro from "../components/ProjectIntro";

const capabilities = [
  {
    number: "01",
    title: "Expressive Robotics",
    description:
      "Exploration of robotic personality through physical posture, expressive gestures and digital facial expressions.",
  },
  {
    number: "02",
    title: "Embedded Control",
    description:
      "Experimental integration of microcontrollers, electronic components and software-driven robotic behavior.",
  },
  {
    number: "03",
    title: "Sensor Integration",
    description:
      "Research into environmental awareness and responsive interaction through future sensor integration.",
  },
  {
    number: "04",
    title: "Modular Construction",
    description:
      "A compact physical architecture designed for iterative experimentation, component integration and mechanical development.",
  },
  {
    number: "05",
    title: "Digital Expressions",
    description:
      "A digital facial display exploring visual expressions and the communication of robotic personality.",
  },
  {
    number: "06",
    title: "Intelligent Interaction",
    description:
      "Future exploration of conversational interfaces, contextual behavior and AI-assisted human–robot interaction.",
  },
];

const technologies = [
  "3D Printing",
  "Embedded Systems",
  "Microcontrollers",
  "Robotics",
  "Digital Displays",
  "Electronics",
  "Mechanical Assembly",
  "Rapid Prototyping",
];

const roadmap = [
  {
    phase: "Phase 01",
    title: "Physical Prototype",
    status: "Prototype Built",
    description:
      "Construction and assembly of the compact humanoid robot body.",
  },
  {
    phase: "Phase 02",
    title: "Electronic Integration",
    status: "Experimental",
    description:
      "Integration of embedded electronics and digital facial expressions.",
  },
  {
    phase: "Phase 03",
    title: "Motion & Behavior",
    status: "Planned",
    description:
      "Development of controlled movement, expressive gestures and repeatable behavioral sequences.",
  },
  {
    phase: "Phase 04",
    title: "Environmental Awareness",
    status: "Planned",
    description:
      "Integration of sensors for environmental detection and responsive interaction.",
  },
  {
    phase: "Phase 05",
    title: "AI-Assisted Interaction",
    status: "Research",
    description:
      "Exploration of conversational intelligence, contextual responses and personalized robotic behavior.",
  },
];

const CompactRobotPage = () => {
  return (
    <main className="min-h-screen bg-black text-white">
      <NavBar />

      <ProjectIntro
        category="Robotics"
        title="Mochi"
        subtitle="Compact Robot System"
        description="An experimental compact humanoid robotics project exploring physical personality, digital expressions, embedded electronics and responsive human–robot interaction through a modular physical prototype."
        image="/img/projects/compact-robot.png"
        status="Prototype"
        imagePosition="center"
      />

      <div className="mx-auto max-w-6xl px-6 pb-16 pt-8 md:px-12">

        {/* PROJECT METADATA */}
        <section className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">

          {[
            ["Category", "Robotics"],
            ["Status", "Prototype"],
            ["Project Name", "Mochi"],
            ["Type", "Physical Robot"],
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
            Small robot. Physical personality.
          </h2>

          <p className="mt-6 max-w-4xl leading-8 text-white/55">
            Mochi is a compact robotics experiment focused on the
            relationship between physical design, digital expression
            and interactive behavior.
          </p>

          <p className="mt-4 max-w-4xl leading-8 text-white/55">
            Unlike industrial robotics systems primarily designed
            around operational efficiency, this project explores how
            a small humanoid platform can communicate personality
            through appearance, movement and electronic expressions.
          </p>

          <p className="mt-4 max-w-4xl leading-8 text-white/55">
            The physical prototype provides a foundation for
            experimentation with embedded electronics, mechanical
            construction and future intelligent interaction systems.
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
            From concept to prototype.
          </h2>

          <p className="mt-5 max-w-3xl leading-7 text-white/55">
            Original development photography documenting the physical
            compact humanoid robot and its experimental electronic
            integration.
          </p>

          <div className="mt-8 grid items-center gap-8 rounded-2xl border border-white/10 bg-white/[0.03] p-5 md:grid-cols-2 md:p-8">

            <figure className="overflow-hidden rounded-xl border border-white/10 bg-black">

              <img
                src="/img/projects/compact-robot/prototype-01.png"
                alt="Original Mochi compact humanoid robot prototype"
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
                Compact humanoid prototype.
              </h3>

              <p className="mt-5 leading-8 text-white/55">
                The original physical prototype features a compact
                black humanoid body, articulated body sections and
                an illuminated digital facial display.
              </p>

              <p className="mt-4 leading-8 text-white/55">
                The platform serves as an experimental environment
                for mechanical assembly, electronic integration and
                expressive robotics development.
              </p>

              <div className="mt-8 space-y-4">

                {[
                  "Compact humanoid construction",
                  "Black modular body components",
                  "Digital facial expressions",
                  "Experimental embedded electronics",
                  "Articulated mechanical structure",
                  "Physical interaction research",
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

        {/* TECHNOLOGY STACK */}
        <section className="mt-20">

          <p className="text-xs uppercase tracking-[0.3em] text-[#d4ff00]">
            04 / Technical Foundation
          </p>

          <h2 className="mt-4 text-4xl font-bold">
            Technology stack.
          </h2>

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

        {/* ROADMAP */}
        <section className="mt-20">

          <p className="text-xs uppercase tracking-[0.3em] text-[#d4ff00]">
            05 / Development Roadmap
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
            06 / Future Direction
          </p>

          <h2 className="mt-5 text-4xl font-black md:text-5xl">
            Beyond mechanics<span className="text-[#d4ff00]">.</span>
          </h2>

          <p className="mt-5 max-w-3xl leading-8 text-white/55">
            The long-term research direction is to explore how
            compact physical robotics can be combined with
            intelligent software, expressive behavior and
            contextual interaction.
          </p>

          <p className="mt-4 max-w-3xl leading-8 text-white/55">
            A potential future integration with the LKNZMZD JARVIS
            project could provide a software foundation for
            conversational and context-aware robotic interaction.
            This integration remains a research objective.
          </p>

          <Link
            to="/projects/jarvis"
            className="mt-8 inline-flex rounded-xl bg-[#d4ff00] px-6 py-4 text-sm font-bold text-black transition hover:bg-white"
          >
            Explore JARVIS Project ↗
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

export default CompactRobotPage;
