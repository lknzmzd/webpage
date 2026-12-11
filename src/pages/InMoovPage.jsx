
import { Link } from "react-router-dom";
import NavBar from "../components/Navbar";
import ProjectIntro from "../components/ProjectIntro";

const capabilities = [
  {
    number: "01",
    title: "Mechanical Architecture",
    description:
      "Modular humanoid construction using 3D-printed structural components, articulated joints and independently assembled body sections.",
  },
  {
    number: "02",
    title: "Motion Control",
    description:
      "Development of controlled joint movement, servo integration and mechanical coordination across humanoid body components.",
  },
  {
    number: "03",
    title: "Embedded Electronics",
    description:
      "Integration of electronic components, actuator wiring and embedded control systems within the physical robot.",
  },
  {
    number: "04",
    title: "Human–Robot Interaction",
    description:
      "Exploration of expressive movement, responsive behavior and future intelligent interaction capabilities.",
  },
];

const roadmap = [
  {
    phase: "Phase 01",
    title: "Physical Construction",
    status: "Prototype built",
    description:
      "3D printing and assembly of humanoid structural components.",
  },
  {
    phase: "Phase 02",
    title: "Electromechanical Integration",
    status: "Development",
    description:
      "Actuator installation, wiring, joint calibration and movement testing.",
  },
  {
    phase: "Phase 03",
    title: "Coordinated Motion",
    status: "Planned",
    description:
      "Development of coordinated gestures and repeatable movement sequences.",
  },
  {
    phase: "Phase 04",
    title: "Intelligent Interaction",
    status: "Research",
    description:
      "Exploration of perception, voice interaction and AI-assisted control.",
  },
];

const technologies = [
  "3D Printing",
  "Humanoid Robotics",
  "Servo Control",
  "Embedded Systems",
  "Mechanical Assembly",
  "Electronics",
  "Motion Control",
  "Rapid Prototyping",
];

const InMoovPage = () => {
  return (
    <main className="min-h-screen bg-black text-white">
      <NavBar />

      <ProjectIntro
        category="Robotics"
        title="InMoov"
        subtitle="Humanoid Robotics Platform"
        description="A modular, life-size humanoid robotics project based on the open-source InMoov platform, exploring mechanical assembly, motion control, servo coordination and embedded system integration."
        image="/img/projects/inmoov.png"
        status="Active Development"
        imagePosition="center"
      />

      <div className="mx-auto max-w-6xl px-6 pb-16 pt-8 md:px-12">

        {/* PROJECT METADATA */}
        <section className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
          {[
            ["Category", "Robotics"],
            ["Status", "Active Development"],
            ["Platform", "InMoov"],
            ["Type", "Physical Prototype"],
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
            Engineering a humanoid.
          </h2>

          <p className="mt-6 max-w-4xl leading-8 text-white/55">
            The project investigates the practical challenges of building
            a human-scale robotic system through modular construction,
            mechanical assembly and electronic integration.
          </p>

          <p className="mt-4 max-w-4xl leading-8 text-white/55">
            Rather than treating humanoid robotics as a purely software
            problem, this implementation provides a physical environment
            for studying mechanical limitations, actuator behavior,
            structural design and control-system development.
          </p>
        </section>

        {/* CAPABILITIES */}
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

        {/* REAL PROTOTYPE */}
        <section className="mt-20">
          <p className="text-xs uppercase tracking-[0.3em] text-[#d4ff00]">
            03 / Physical Development
          </p>

          <h2 className="mt-4 text-4xl font-bold">
            From components to reality.
          </h2>

          <p className="mt-5 max-w-3xl leading-7 text-white/55">
            Original development photography documenting the physical
            humanoid prototype, mechanical assembly and ongoing
            engineering work.
          </p>

          <div className="mt-8 grid items-center gap-8 rounded-2xl border border-white/10 bg-white/[0.03] p-5 md:grid-cols-2 md:p-8">

            <figure className="overflow-hidden rounded-xl border border-white/10 bg-black">
              <img
                src="/img/projects/inmoov/prototype-01.png"
                alt="Original physical InMoov humanoid robot prototype"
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
                Physical humanoid prototype.
              </h3>

              <p className="mt-5 leading-8 text-white/55">
                The prototype demonstrates the physical assembly of
                humanoid structural components, including the head,
                torso, arm and lower-body sections.
              </p>

              <div className="mt-8 space-y-4">
                {[
                  "3D-printed structural components",
                  "Modular humanoid body construction",
                  "Articulated mechanical assemblies",
                  "Electronic integration and wiring",
                  "Experimental development platform",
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

        {/* OPEN-SOURCE ATTRIBUTION */}
        <section className="mt-20 rounded-2xl border border-white/10 bg-white/[0.04] p-8 md:p-12">
          <p className="text-xs uppercase tracking-[0.3em] text-[#d4ff00]">
            06 / Open-Source Foundation
          </p>

          <h2 className="mt-5 text-4xl font-black md:text-5xl">
            Built on InMoov<span className="text-[#d4ff00]">.</span>
          </h2>

          <p className="mt-5 max-w-3xl leading-8 text-white/55">
            InMoov is an open-source humanoid robotics project created
            by Gaël Langevin. This LKNZMZD project represents a personal
            implementation, physical construction and experimental
            development based on the original platform.
          </p>

          <a
            href="https://inmoov.fr/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex rounded-xl bg-[#d4ff00] px-6 py-4 text-sm font-bold text-black transition hover:bg-white"
          >
            Visit Original InMoov Project ↗
          </a>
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

export default InMoovPage;
