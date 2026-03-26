import { Link } from "react-router-dom";
import NavBar from "../components/Navbar";

const chessBoardImages = [
  {
    src: "/images/chess-board/chess-board-1.jpg",
    alt: "Smart Chess Board overall build",
    label: "Board Layout",
  },
  {
    src: "/images/chess-board/chess-board-2.jpg",
    alt: "Smart Chess Board sensor grid",
    label: "Sensor Grid",
  },
  {
    src: "/images/chess-board/chess-board-3.jpg",
    alt: "Smart Chess Board LED setup",
    label: "LED Feedback",
  },
  {
    src: "/images/chess-board/chess-board-4.jpg",
    alt: "Smart Chess Board PCB planning",
    label: "PCB Planning",
  },
  {
    src: "/images/chess-board/chess-board-5.jpg",
    alt: "Smart Chess Board wiring detail",
    label: "Wiring Detail",
  },
  {
    src: "/images/chess-board/chess-board-6.jpg",
    alt: "Smart Chess Board prototype test",
    label: "Prototype Test",
  },
];

const SmartChessBoardPage = () => {
  const scrollingImages = [...chessBoardImages, ...chessBoardImages];

  return (
    <main className="min-h-screen bg-black px-6 py-24 text-white md:px-10">
      <style>{`
        .chess-scroll-track {
          display: flex;
          gap: 1.5rem;
          width: max-content;
          animation: chessScroll 32s linear infinite;
        }

        .chess-scroll-wrap:hover .chess-scroll-track {
          animation-play-state: paused;
        }

        @keyframes chessScroll {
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
            LKNZMZD / Projects / Smart Chess Board
          </p>

          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <h1 className="text-4xl font-bold md:text-6xl">
                Smart Chess Board / Interactive Board System
              </h1>
              <p className="mt-6 max-w-3xl text-base leading-7 text-white/70 md:text-lg">
                An interactive embedded interface built around piece detection,
                real-time board feedback, and physical gameplay enhanced by
                sensing and visual response.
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
            Snapshots from board prototyping, sensor layout, LED feedback tests,
            and embedded system planning stages.
          </p>

          <div className="chess-scroll-wrap relative mt-6 overflow-hidden">
            <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-16 bg-gradient-to-r from-black to-transparent" />
            <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-16 bg-gradient-to-l from-black to-transparent" />

            <div className="chess-scroll-track">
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
              The core idea behind this project is to build an interactive chess
              board that can sense piece placement and respond visually in real
              time.
            </p>
            <p className="mt-4 text-sm leading-7 text-white/65 md:text-base">
              It combines embedded electronics, sensor grids, and LED feedback
              into a physical interface that bridges traditional gameplay with
              digital interaction.
            </p>
            <p className="mt-4 text-sm leading-7 text-white/65 md:text-base">
              The system is designed to track moves, visualize game state, and
              create a responsive, intelligent board experience.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <h2 className="text-2xl font-semibold">Why It Matters</h2>
            <p className="mt-4 text-sm leading-7 text-white/65 md:text-base">
              This project explores how physical interfaces can become
              interactive systems by embedding sensing and feedback directly
              into the environment.
            </p>
            <p className="mt-4 text-sm leading-7 text-white/65 md:text-base">
              Instead of relying on screens, the board itself becomes the
              interface — detecting actions, interpreting moves, and responding
              visually.
            </p>
            <p className="mt-4 text-sm leading-7 text-white/65 md:text-base">
              It builds a foundation for smart surfaces, interactive tables, and
              future human-machine interfaces beyond robotics.
            </p>
          </div>
        </section>

        <section className="mb-16 grid gap-6 md:grid-cols-3">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <h3 className="text-xl font-semibold">Mechanical / Board System</h3>
            <p className="mt-4 text-sm leading-7 text-white/65">
              A structured chess board integrating embedded components beneath
              each square, designed for accurate piece detection and clean
              physical layout. Focuses on compact design, wiring organization,
              and scalable grid architecture.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <h3 className="text-xl font-semibold">Control & Electronics</h3>
            <p className="mt-4 text-sm leading-7 text-white/65">
              Sensor-based input system using hall sensors or magnetic detection
              combined with LED output per square. Managed through
              microcontroller logic to read board state, process moves, and
              control visual feedback in real time.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <h3 className="text-xl font-semibold">Interaction & Game Logic</h3>
            <p className="mt-4 text-sm leading-7 text-white/65">
              Interprets piece positions and transitions to understand moves and
              board state. Coordinates LED responses to highlight actions,
              validate moves, or provide interactive guidance.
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
                <li>Core concept for interactive chess board defined</li>
                <li>Initial sensor + LED architecture planned</li>
                <li>Early prototyping of square-level detection explored</li>
                <li>Board layout and system structure designed</li>
              </ul>
            </div>

            <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-white/40">
                Next
              </p>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-white/65">
                <li>Build full sensor grid and validate detection accuracy</li>
                <li>Integrate LED feedback across all squares</li>
                <li>Develop move detection and interpretation logic</li>
                <li>Optimize wiring, PCB design, and system stability</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="mb-16 rounded-3xl border border-white/10 bg-white/5 p-6 md:p-8">
          <h2 className="text-2xl font-semibold md:text-3xl">Key Features</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
              <p className="text-sm leading-6 text-white/65">
                Real-time piece detection
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
              <p className="text-sm leading-6 text-white/65">
                LED-based move visualization
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
              <p className="text-sm leading-6 text-white/65">
                Embedded sensor grid
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
              <p className="text-sm leading-6 text-white/65">
                Expandable PCB architecture
              </p>
            </div>
          </div>
        </section>

        <section className="rounded-3xl border border-white/10 bg-white/5 p-6 md:p-8">
          <h2 className="text-2xl font-semibold md:text-3xl">Future Direction</h2>
          <p className="mt-4 max-w-4xl text-sm leading-7 text-white/65 md:text-base">
            The system will evolve into a fully interactive board capable of
            real-time game tracking, move validation, and advanced visual
            feedback. Future development may include AI integration, training
            modes, and connected gameplay, turning the board into an intelligent
            interactive platform.
          </p>
        </section>
      </div>
    </main>
  );
};

export default SmartChessBoardPage;