import { Link } from "react-router-dom";
import NavBar from "../components/Navbar";

const observerImages = [
  {
    src: "/img/observer-1.webp",
    alt: "Observer early assembly",
    label: "Early Assembly",
  },
  {
    src: "/img/observer-2.webp",
    alt: "Observer eye mechanism",
    label: "Eye Mechanism",
  },
  {
    src: "/img/observer-3.webp",
    alt: "Observer servo test",
    label: "Servo Test",
  },
  {
    src: "/img/observer-1.webp",
    alt: "Observer structure layout",
    label: "Structure Layout",
  },
  {
    src: "/img/observer-2.webp",
    alt: "Observer motion setup",
    label: "Motion Setup",
  },
  {
    src: "/img/observer-3.webp",
    alt: "Observer wiring and control",
    label: "Control Setup",
  },
];

const Observer = () => {
  const scrollingImages = [...observerImages, ...observerImages];

  return (
    <main className="min-h-screen bg-black px-6 py-24 text-white md:px-10">
      <style>{`
        .observer-scroll-track {
          display: flex;
          gap: 1.5rem;
          width: max-content;
          animation: observerScroll 32s linear infinite;
        }

        .observer-scroll-wrap:hover .observer-scroll-track {
          animation-play-state: paused;
        }

        @keyframes observerScroll {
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
            LKNZMZD / Projects / Observer
          </p>

          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <h1 className="text-4xl font-bold md:text-6xl">
                Observer / Kinetic Eye System
              </h1>
              <p className="mt-6 max-w-3xl text-base leading-7 text-white/70 md:text-lg">
                A kinetic robotic installation built as a full-stack expressive
                system — combining mechanical eye movement, embedded control,
                and deliberate visual tension to create the feeling of presence,
                surveillance, and motion-driven awareness.
              </p>
            </div>

            <div className="flex flex-col items-start gap-3 md:items-end">
              <span className="inline-flex rounded-full border border-yellow-500/20 bg-yellow-500/15 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-yellow-300">
                In Progress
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
            Snapshots from early prototyping, mechanical eye tests, structural
            iteration, and system integration stages.
          </p>

          <div className="observer-scroll-wrap relative mt-6 overflow-hidden">
            <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-16 bg-gradient-to-r from-black to-transparent" />
            <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-16 bg-gradient-to-l from-black to-transparent" />

            <div className="observer-scroll-track">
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
              The core idea behind Observer is to create a robotic installation
              that feels visually aware. Instead of focusing only on utility,
              the project explores emotional presence through mechanical motion,
              synchronized eye behavior, and a deliberately designed visual
              identity.
            </p>
            <p className="mt-4 text-sm leading-7 text-white/65 md:text-base">
              It combines servo-driven mechanisms, physical structure, and
              coordinated control into a system that communicates not through
              speech or interface, but through gaze, timing, and motion.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <h2 className="text-2xl font-semibold">Why It Matters</h2>
            <p className="mt-4 text-sm leading-7 text-white/65 md:text-base">
              This project sits at the intersection of robotics engineering,
              interaction design, and art-tech experimentation.
            </p>
            <p className="mt-4 text-sm leading-7 text-white/65 md:text-base">
              It goes beyond building a moving object — focusing on how physical
              systems can create emotional effect through synchronization,
              structure, and visual presence.
            </p>
            <p className="mt-4 text-sm leading-7 text-white/65 md:text-base">
              It builds a foundation for future systems where robotics is not
              only functional, but expressive, atmospheric, and intentionally
              reactive.
            </p>
          </div>
        </section>

        <section className="mb-16 grid gap-6 md:grid-cols-3">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <h3 className="text-xl font-semibold">Mechanical System</h3>
            <p className="mt-4 text-sm leading-7 text-white/65">
              Eye modules, moving components, servo-mounted mechanisms, and a
              structural layout designed for expressive motion, alignment, and
              visual impact across the full installation.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <h3 className="text-xl font-semibold">Control & Electronics</h3>
            <p className="mt-4 text-sm leading-7 text-white/65">
              Microcontroller-based motion control, coordinated servo behavior,
              power planning, and iterative prototyping focused on stable
              synchronized response across multiple eye units.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <h3 className="text-xl font-semibold">Motion & Presence</h3>
            <p className="mt-4 text-sm leading-7 text-white/65">
              Development of synchronized gaze behavior, movement sequencing, and
              response timing to create the sensation that the system is aware,
              watchful, and mechanically alive in a deliberate way.
            </p>
          </div>
        </section>

        <section className="mb-16 rounded-3xl border border-white/10 bg-white/5 p-6 md:p-8">
          <h2 className="text-2xl font-semibold md:text-3xl">Current Progress</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-white/40">
                Completed
              </p>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-white/65">
                <li>Initial concept direction defined</li>
                <li>Mechanical eye movement prototypes started</li>
                <li>Servo-based motion experimentation underway</li>
                <li>Visual identity and project framing established</li>
                <li>Early eye structure and motion tests in progress</li>
              </ul>
            </div>

            <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-white/40">
                Next
              </p>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-white/65">
                <li>Expand synchronized eye movement behavior</li>
                <li>Refine structural design and installation layout</li>
                <li>Improve control logic and response timing</li>
                <li>Strengthen system coordination across multiple eye units</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="rounded-3xl border border-white/10 bg-white/5 p-6 md:p-8">
          <h2 className="text-2xl font-semibold md:text-3xl">Future Direction</h2>
          <p className="mt-4 max-w-4xl text-sm leading-7 text-white/65 md:text-base">
            Observer is intended to grow beyond a prototype into a more refined
            robotic installation with stronger motion choreography, improved
            structural composition, and richer audiovisual documentation. Over
            time, this page can evolve into a full project log with media, build
            notes, electronics details, synchronization studies, and motion
            demonstrations.
          </p>
        </section>
      </div>
    </main>
  );
};

export default Observer;