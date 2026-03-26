import { Link } from "react-router-dom";
import NavBar from "../components/Navbar";

const inmoovImages = [
  {
    src: "/images/inmoov/inmoov-hero.jpg",
    alt: "InMoov early assembly",
    label: "Early Assembly",
  },
  {
    src: "/images/inmoov/inmoov-head.jpg",
    alt: "InMoov head prototype",
    label: "Head Prototype",
  },
  {
    src: "/images/inmoov/inmoov-servo.jpg",
    alt: "InMoov servo test setup",
    label: "Servo Test",
  },
  {
    src: "/images/inmoov/inmoov-frame.jpg",
    alt: "InMoov frame structure",
    label: "Frame Structure",
  },
  {
    src: "/images/inmoov/inmoov-wiring.jpg",
    alt: "InMoov wiring setup",
    label: "Wiring Setup",
  },
  {
    src: "/images/inmoov/inmoov-printed-parts.jpg",
    alt: "InMoov printed parts",
    label: "Printed Parts",
  },
];

const InMoovPage = () => {
  const scrollingImages = [...inmoovImages, ...inmoovImages];

  return (
    <main className="min-h-screen bg-black px-6 py-24 text-white md:px-10">
      <style>{`
        .inmoov-scroll-track {
          display: flex;
          gap: 1.5rem;
          width: max-content;
          animation: inmoovScroll 32s linear infinite;
        }

        .inmoov-scroll-wrap:hover .inmoov-scroll-track {
          animation-play-state: paused;
        }

        @keyframes inmoovScroll {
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
            LKNZMZD / Projects / InMoov
          </p>

          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <h1 className="text-4xl font-bold md:text-6xl">
                InMoov / Humanoid Platform
              </h1>
              <p className="mt-6 max-w-3xl text-base leading-7 text-white/70 md:text-lg">
                A modular humanoid robotics platform built as a full-stack
                engineering system — combining 3D printing, embedded control,
                and coordinated motion.
              </p>
            </div>

            <div className="flex flex-col items-start gap-3 md:items-end">
              <span className="inline-flex rounded-full border border-yellow-500/20 bg-yellow-500/15 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-yellow-300">
                Active Development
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
            Snapshots from early prototyping, mechanical testing, and system
            integration stages.
          </p>

          <div className="inmoov-scroll-wrap relative mt-6 overflow-hidden">
            <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-16 bg-gradient-to-r from-black to-transparent" />
            <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-16 bg-gradient-to-l from-black to-transparent" />

            <div className="inmoov-scroll-track">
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
              The core idea behind this project is to build a fully functional
              humanoid robotic system from the ground up. It combines 3D
              printing, embedded electronics, and control logic to create a
              physical platform capable of coordinated motion and interaction.
            </p>
            <p className="mt-4 text-sm leading-7 text-white/65 md:text-base">
              Rather than focusing on a single function, the goal is to
              understand how mechanical structures, servo systems, and software
              control integrate into a complete robotic architecture.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <h2 className="text-2xl font-semibold">Why It Matters</h2>
            <p className="mt-4 text-sm leading-7 text-white/65 md:text-base">
              This project is my entry into full-scale robotics engineering.
            </p>
            <p className="mt-4 text-sm leading-7 text-white/65 md:text-base">
              It goes beyond assembling a humanoid — focusing on understanding
              how mechanical systems, control logic, and electronics work
              together under real constraints.
            </p>
            <p className="mt-4 text-sm leading-7 text-white/65 md:text-base">
              It builds the foundation for future systems in robotics, autonomy,
              and intelligent machines.
            </p>
          </div>
        </section>

        <section className="mb-16 grid gap-6 md:grid-cols-3">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <h3 className="text-xl font-semibold">Mechanical System</h3>
            <p className="mt-4 text-sm leading-7 text-white/65">
              Modular 3D-printed components forming the humanoid structure,
              designed for joint articulation and structural stability. Includes
              servo-mounted joints, structural alignment, and iterative part
              refinement for accurate movement and load handling.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <h3 className="text-xl font-semibold">Control & Electronics</h3>
            <p className="mt-4 text-sm leading-7 text-white/65">
              Microcontroller-driven servo control system managing multiple
              actuators simultaneously. Focuses on power distribution, signal
              stability, and synchronized motion across joints, with ongoing
              calibration and testing.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <h3 className="text-xl font-semibold">Motion & Coordination</h3>
            <p className="mt-4 text-sm leading-7 text-white/65">
              Development of coordinated movement logic across multiple joints,
              including timing synchronization and motion sequencing. Aims to
              achieve smooth, controlled humanoid motion through iterative
              tuning and system-level integration.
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
                <li>Initial humanoid concept and system direction defined</li>
                <li>
                  Early 3D printed components and structural prototypes created
                </li>
                <li>Servo placement and joint movement testing started</li>
                <li>Head structure prototyping in progress</li>
                <li>
                  Basic control logic and communication between components
                  established
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-white/40">
                Next
              </p>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-white/65">
                <li>Improve multi-servo synchronization and motion coordination</li>
                <li>Refine mechanical structure and joint alignment</li>
                <li>Stabilize power delivery and reduce signal noise</li>
                <li>
                  Integrate full-body control system and expand movement
                  capabilities
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className="rounded-3xl border border-white/10 bg-white/5 p-6 md:p-8">
          <h2 className="text-2xl font-semibold md:text-3xl">
            Future Direction
          </h2>
          <p className="mt-4 max-w-4xl text-sm leading-7 text-white/65 md:text-base">
            InMoov is intended to grow from an educational and experimental
            robotics build into a more integrated humanoid platform with
            stronger motion coordination, improved structural refinement, and a
            broader control architecture. Over time, this page can evolve into a
            full engineering log with media, subsystem notes, electronics
            details, calibration records, and progressively more advanced
            movement demonstrations.
          </p>
        </section>
      </div>
    </main>
  );
};

export default InMoovPage;