
import { Link } from "react-router-dom";
import NavBar from "../components/Navbar";
import ProjectIntro from "../components/ProjectIntro";

const capabilities = [
  { number: "01", title: "Mechanical System", description: "Servo-mounted eye modules and moving components designed for expressive motion, alignment and visual impact." },
  { number: "02", title: "Control & Electronics", description: "Microcontroller-based motion control, coordinated servo behavior and power planning." },
  { number: "03", title: "Motion & Presence", description: "Development of synchronized gaze behavior, movement sequencing and response timing." },
  { number: "04", title: "Structural Design", description: "Iterative refinement of the physical eye structures and installation layout." },
  { number: "05", title: "System Coordination", description: "Exploration of stable synchronized response across multiple eye units." },
  { number: "06", title: "Expressive Interaction", description: "Research into visual presence and emotional effect through gaze, timing and mechanical movement." },
];

const technologies = [
  "Robotics", "Servo Control", "Microcontrollers", "Embedded Systems",
  "Electronics", "Mechanical Assembly", "Motion Sequencing", "Rapid Prototyping",
];

const roadmap = [
  { phase: "Phase 01", title: "Concept & Visual Identity", status: "Defined", description: "Initial concept direction, visual identity and project framing established." },
  { phase: "Phase 02", title: "Mechanical Eye Prototypes", status: "In Progress", description: "Early eye structures and servo-based motion experiments." },
  { phase: "Phase 03", title: "Synchronized Motion", status: "Planned", description: "Expand coordinated gaze behavior and movement sequencing across eye units." },
  { phase: "Phase 04", title: "Installation Structure", status: "Planned", description: "Refine structural design and installation layout." },
  { phase: "Phase 05", title: "Control Refinement", status: "Planned", description: "Improve control logic, response timing and system coordination." },
];

const Observer = () => {
  return (
    <main className="min-h-screen bg-black text-white">
      <NavBar />

      <ProjectIntro
        category="Robotics"
        title="Observer"
        subtitle="Kinetic Eye System"
        description="A kinetic robotic installation combining mechanical eye movement, embedded control, and synchronized gaze to explore expressive motion and visual presence."
        image="/img/observer-1.webp"
        status="In Progress"
        imagePosition="center"
      />

      <div className="mx-auto max-w-6xl px-6 pb-16 pt-8 md:px-12">

        {/* PROJECT METADATA */}
        <section className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">

          {[
            ["Category", "Robotics"],
            ["Status", "In Progress"],
            ["Platform", "Embedded System"],
            ["Type", "Kinetic Installation"],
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
            Engineering visual presence.
          </h2>
          <p className="mt-6 max-w-4xl leading-8 text-white/55">
            Observer explores emotional presence through mechanical motion, synchronized eye behavior and a deliberately designed visual identity.
          </p>
          <p className="mt-4 max-w-4xl leading-8 text-white/55">
            It combines servo-driven mechanisms, physical structure and coordinated control to communicate through gaze, timing and motion rather than speech.
          </p>
          <p className="mt-4 max-w-4xl leading-8 text-white/55">
            The project sits at the intersection of robotics engineering, interaction design and art-tech experimentation.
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
          <h2 className="mt-4 text-4xl font-bold">From mechanism to motion.</h2>
          <p className="mt-5 max-w-3xl leading-7 text-white/55">
            Original development photography documenting mechanical eye tests and servo experimentation.
          </p>
          <div className="mt-8 grid gap-8 rounded-2xl border border-white/10 bg-white/[0.03] p-5 md:grid-cols-2 md:p-8">
            {[
              ["/img/observer-2.webp", "Eye Mechanism"],
              ["/img/observer-3.webp", "Servo Test"],
            ].map(([src, label]) => (
              <figure key={src} className="overflow-hidden rounded-xl border border-white/10 bg-black">
                <img src={src} alt={label} loading="lazy" className="h-[320px] w-full object-contain" />
                <figcaption className="border-t border-white/10 p-4 text-xs text-white/40">
                  {label} — LKNZMZD Lab
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* PROPOSED SYSTEM ARCHITECTURE */}
        <section className="mt-20">

          <p className="text-xs uppercase tracking-[0.3em] text-[#d4ff00]">
            04 / System Architecture
          </p>

          <h2 className="mt-4 text-4xl font-bold">
            Coordinated mechanical expression.
          </h2>
          <p className="mt-5 max-w-3xl leading-7 text-white/55">
            The conceptual architecture connects movement sequencing to embedded control and physical eye mechanisms.
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-4">
            {[
              ["01", "Motion Logic", "Gaze behavior and movement sequencing"],
              ["02", "Control Layer", "Microcontroller-based coordination"],
              ["03", "Actuation", "Servo-driven eye mechanisms"],
              ["04", "Physical Expression", "Synchronized gaze and visual presence"],
            ].map(([number, title, description]) => (
              <div key={number} className="rounded-xl border border-white/10 bg-white/[0.04] p-6">
                <p className="text-xs tracking-widest text-[#d4ff00]">{number} →</p>
                <h3 className="mt-4 text-lg font-bold">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-white/50">{description}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs text-white/35">
            Conceptual architecture — multi-eye coordination remains under development.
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
            Technologies involved in current experimentation and planned system development.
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
            Beyond mechanics<span className="text-[#d4ff00]">.</span>
          </h2>
          <p className="mt-5 max-w-3xl leading-8 text-white/55">
            Observer is intended to evolve into a refined robotic installation with stronger motion choreography, improved structural composition and richer audiovisual documentation.
          </p>
          <p className="mt-4 max-w-3xl leading-8 text-white/55">
            Future development may include detailed build notes, electronics documentation, synchronization studies and motion demonstrations.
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

export default Observer;
