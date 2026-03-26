import { Link } from "react-router-dom";
import NavBar from "../components/Navbar";

const compactRobotImages = [
  {
    src: "/images/compact-robot/compact-robot-1.jpg",
    alt: "Compact Robot early assembly",
    label: "Early Assembly",
  },
  {
    src: "/images/compact-robot/compact-robot-2.jpg",
    alt: "Compact Robot structure prototype",
    label: "Structure Prototype",
  },
  {
    src: "/images/compact-robot/compact-robot-3.jpg",
    alt: "Compact Robot interaction test",
    label: "Interaction Test",
  },
  {
    src: "/images/compact-robot/compact-robot-4.jpg",
    alt: "Compact Robot motion setup",
    label: "Motion Setup",
  },
  {
    src: "/images/compact-robot/compact-robot-5.jpg",
    alt: "Compact Robot control layout",
    label: "Control Layout",
  },
  {
    src: "/images/compact-robot/compact-robot-6.jpg",
    alt: "Compact Robot hardware detail",
    label: "Hardware Detail",
  },
];

const CompactRobotPage = () => {
  const scrollingImages = [...compactRobotImages, ...compactRobotImages];

  return (
    <main className="min-h-screen bg-black px-6 py-24 text-white md:px-10">
      <style>{`
        .compact-scroll-track {
          display: flex;
          gap: 1.5rem;
          width: max-content;
          animation: compactScroll 32s linear infinite;
        }

        .compact-scroll-wrap:hover .compact-scroll-track {
          animation-play-state: paused;
        }

        @keyframes compactScroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(calc(-50% - 0.75rem));
          }
        }
      `}</style>

      <NavBar />

      <div className="mx-auto max-w-6xl">
        <section className="mb-14">
          <p className="mb-3 text-sm uppercase tracking-[0.2em] text-white/50">
            LKNZMZD / Projects / Compact Robot
          </p>

          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <h1 className="text-4xl font-bold md:text-6xl">
                Compact Robot / Mochi Concept
              </h1>
              <p className="mt-6 max-w-3xl text-base leading-7 text-white/70 md:text-lg">
                A compact interactive robotic platform focused on responsiveness,
                behavior, and expressive feedback. It explores how minimal
                hardware, simple structures, and motion logic can create a
                system that feels reactive, engaging, and alive.
              </p>
            </div>

            <div className="flex flex-col items-start gap-3 md:items-end">
              <span className="inline-flex rounded-full border border-purple-500/20 bg-purple-500/15 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-purple-300">
                Prototype
              </span>

              <Link
                to="/projects"
                className="inline-flex items-center rounded-full border border-white/10 px-4 py-2 text-sm font-medium text-white transition hover:border-white/20 hover:bg-white/8"
              >
                ← Back to Project Layer
              </Link>
            </div>
          </div>
        </section>

        <section className="mb-16">
          <p className="text-xs uppercase tracking-[0.2em] text-white/40">
            Build Visuals
          </p>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-white/62 md:text-base">
            Snapshots from prototyping, interaction testing, hardware layout,
            and early motion experiments across the compact robot system.
          </p>

          <div className="compact-scroll-wrap relative mt-6 overflow-hidden">
            <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-16 bg-gradient-to-r from-black to-transparent" />
            <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-16 bg-gradient-to-l from-black to-transparent" />

            <div className="compact-scroll-track">
              {scrollingImages.map((image, index) => (
                <div key={`${image.src}-${index}`} className="w-[320px] shrink-0">
                  <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/5">
                    <img
                      src={image.src}
                      alt={image.alt}
                      className="h-[280px] w-full object-cover transition duration-300 hover:scale-[1.03]"
                    />
                  </div>
                  <p className="mt-3 text-sm text-white/60">{image.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mb-16 grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <h2 className="text-2xl font-semibold">Project Overview</h2>
            <p className="mt-4 text-sm leading-7 text-white/65 md:text-base">
              The core idea behind this project is to build a compact,
              expressive robotic system focused on interaction and
              responsiveness. Unlike larger robotic platforms, this system
              explores how minimal hardware and simple structures can still
              produce engaging, lifelike behavior.
            </p>
            <p className="mt-4 text-sm leading-7 text-white/65 md:text-base">
              It serves as an experimental platform for testing interaction
              patterns, behavior logic, and physical feedback in a small form
              factor.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <h2 className="text-2xl font-semibold">Why It Matters</h2>
            <p className="mt-4 text-sm leading-7 text-white/65 md:text-base">
              This project explores a different direction from traditional
              robotics — focusing on personality, responsiveness, and user
              interaction rather than scale or complexity.
            </p>
            <p className="mt-4 text-sm leading-7 text-white/65 md:text-base">
              It helps understand how behavior emerges from simple rules,
              sensors, and motion, forming the foundation for future interactive
              and socially aware robotic systems.
            </p>
            <p className="mt-4 text-sm leading-7 text-white/65 md:text-base">
              The goal is to create a system that feels reactive and alive, even
              with minimal hardware.
            </p>
          </div>
        </section>

        <section className="mb-16 grid gap-6 md:grid-cols-3">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <h3 className="text-xl font-semibold">Mechanical System</h3>
            <p className="mt-4 text-sm leading-7 text-white/65">
              A compact physical structure designed for lightweight movement and
              fast responsiveness. Focuses on minimal components, efficient
              actuation, and a form factor suitable for close-range interaction
              and testing.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <h3 className="text-xl font-semibold">Control & Electronics</h3>
            <p className="mt-4 text-sm leading-7 text-white/65">
              Microcontroller-based control system handling sensor inputs and
              real-time response logic. Designed for quick iteration,
              low-latency feedback, and stable interaction between hardware and
              control behavior.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <h3 className="text-xl font-semibold">Motion & Interaction</h3>
            <p className="mt-4 text-sm leading-7 text-white/65">
              Behavior-driven control logic enabling responsive movement based
              on touch, proximity, or state triggers. Focuses on synchronizing
              motion and feedback to create expressive and reactive interaction
              patterns.
            </p>
          </div>
        </section>

        <section className="mb-16 rounded-3xl border border-white/10 bg-white/5 p-6 md:p-8">
          <h2 className="text-2xl font-semibold md:text-3xl">
            Current Progress
          </h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-white/40">
                Completed
              </p>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-white/65">
                <li>Initial concept for compact interactive robot defined</li>
                <li>Basic structure and form factor prototyped</li>
                <li>Early interaction signals (touch / trigger logic) tested</li>
                <li>Core behavior logic framework established</li>
              </ul>
            </div>

            <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-white/40">
                Next
              </p>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-white/65">
                <li>Improve responsiveness and behavior smoothness</li>
                <li>Expand sensor integration and interaction inputs</li>
                <li>Refine motion patterns for more expressive feedback</li>
                <li>Optimize hardware layout and control stability</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="rounded-3xl border border-white/10 bg-white/5 p-6 md:p-8">
          <h2 className="text-2xl font-semibold md:text-3xl">
            Future Direction
          </h2>
          <p className="mt-4 max-w-4xl text-sm leading-7 text-white/65 md:text-base">
            The system will evolve into a refined interactive robotic platform
            capable of more complex behaviors and adaptive responses. Future
            iterations will focus on improving interaction quality, expanding
            behavior logic, and exploring how minimal systems can deliver rich,
            engaging experiences.
          </p>
        </section>
      </div>
    </main>
  );
};

export default CompactRobotPage;