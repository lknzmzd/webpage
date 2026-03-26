import NavBar from "../components/Navbar";

const RobotLogParser = () => {
  return (
    <main className="min-h-screen bg-black px-6 py-24 text-white md:px-10">
      <NavBar />

      <div className="mx-auto max-w-5xl">
        <p className="mb-3 text-sm uppercase tracking-[0.2em] text-white/45">
          LKNZMZD / Tooling Layer / TL-01
        </p>

        <h1 className="text-4xl font-bold md:text-6xl">
          Robot Incident Log Parser
        </h1>

        <p className="mt-6 max-w-3xl text-base leading-7 text-white/70 md:text-lg">
          Internal tooling module for converting raw warehouse robot incident
          logs into structured TSV output for Feishu and downstream operational
          handling. Designed for parsing consistency, validation, and assisted
          correction of unmatched incident patterns.
        </p>

        <div className="mt-8 grid gap-3 md:grid-cols-2 xl:grid-cols-5">
          <div className="rounded-xl border border-white/10 bg-white/5 p-4">
            <p className="text-[11px] uppercase tracking-[0.18em] text-white/40">
              MODULE ID
            </p>
            <p className="mt-2 text-sm font-medium text-white">TL-01</p>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/5 p-4">
            <p className="text-[11px] uppercase tracking-[0.18em] text-white/40">
              SYSTEM LAYER
            </p>
            <p className="mt-2 text-sm font-medium text-white">TOOLING</p>
          </div>

          <div className="rounded-xl border border-emerald-400/20 bg-emerald-400/10 p-4">
            <p className="text-[11px] uppercase tracking-[0.18em] text-emerald-300/70">
              STATUS
            </p>
            <p className="mt-2 text-sm font-medium text-emerald-300">LIVE</p>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/5 p-4">
            <p className="text-[11px] uppercase tracking-[0.18em] text-white/40">
              ENV
            </p>
            <p className="mt-2 text-sm font-medium text-white">
              WAREHOUSE ROBOTICS
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/5 p-4">
            <p className="text-[11px] uppercase tracking-[0.18em] text-white/40">
              LAST UPDATE
            </p>
            <p className="mt-2 text-sm font-medium text-white">
              2026-03-23 14:32
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href="https://tkservice.lknzmzd.xyz"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition hover:bg-white/80"
          >
            Launch Production Node
          </a>

          <a
            href="https://test.lknzmzd.xyz"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-white/20 px-6 py-3 text-sm font-medium text-white transition hover:border-white/40 hover:bg-white/10"
          >
            Open Test Node
          </a>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-white/10 bg-white/5 p-6">
            <p className="text-xs uppercase tracking-[0.2em] text-white/40">
              SYSTEM POSITION
            </p>
            <p className="mt-4 text-sm leading-7 text-white/65 md:text-base">
              → Primary entry point for incident data processing
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/5 p-6">
            <p className="text-xs uppercase tracking-[0.2em] text-white/40">
              SYSTEM ROLE
            </p>
            <p className="mt-4 text-sm leading-7 text-white/65 md:text-base">
              This module processes raw warehouse incident data and converts it
              into structured operational output for downstream systems. It acts
              as a transformation and validation layer between unstructured
              human input and standardized internal reporting.
            </p>
          </div>
        </div>

        <div className="mt-16 rounded-xl border border-white/10 bg-white/5 p-6">
          <p className="text-xs uppercase tracking-[0.2em] text-white/40">
            OUTPUT FLOW
          </p>

          <div className="mt-6 grid gap-6 md:grid-cols-3">
            <div className="rounded-xl border border-white/10 bg-black/30 p-5">
              <p className="text-xs uppercase tracking-[0.18em] text-white/40">
                INPUT
              </p>
              <div className="mt-4 space-y-3 text-sm text-white/65">
                <p>→ receives raw warehouse incident logs</p>
                <p>→ accepts unstructured text input</p>
              </div>
            </div>

            <div className="rounded-xl border border-white/10 bg-black/30 p-5">
              <p className="text-xs uppercase tracking-[0.18em] text-white/40">
                PROCESSING
              </p>
              <div className="mt-4 space-y-3 text-sm text-white/65">
                <p>→ transforms raw input into structured TSV</p>
                <p>→ applies rule-based classification</p>
                <p>→ performs output validation</p>
              </div>
            </div>

            <div className="rounded-xl border border-white/10 bg-black/30 p-5">
              <p className="text-xs uppercase tracking-[0.18em] text-white/40">
                OUTPUT
              </p>
              <div className="mt-4 space-y-3 text-sm text-white/65">
                <p>→ structured TSV incident data</p>
                <p>→ validated operational output</p>
                <p>→ feeds downstream system modules</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-white/10 bg-white/5 p-6">
            <p className="text-xs uppercase tracking-[0.18em] text-white/40">
              DATA TRANSFORMATION
            </p>
            <p className="mt-3 text-sm leading-7 text-white/65">
              Converts raw warehouse robot incident logs into structured TSV
              format suitable for Feishu and internal operational handling.
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/5 p-6">
            <p className="text-xs uppercase tracking-[0.18em] text-white/40">
              PARSING ENGINE
            </p>
            <p className="mt-3 text-sm leading-7 text-white/65">
              Detects known error templates and maps incident wording into
              consistent operational categories for faster downstream use.
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/5 p-6">
            <p className="text-xs uppercase tracking-[0.18em] text-white/40">
              OUTPUT VALIDATION
            </p>
            <p className="mt-3 text-sm leading-7 text-white/65">
              Checks structure, formatting, and required data presence to reduce
              incomplete or inconsistent output before usage.
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/5 p-6">
            <p className="text-xs uppercase tracking-[0.18em] text-white/40">
              ADAPTIVE LEARNING
            </p>
            <p className="mt-3 text-sm leading-7 text-white/65">
              Surfaces unmatched incident cases to support assisted correction
              and continuous rule expansion over time.
            </p>
          </div>
        </div>

        <div className="mt-16 rounded-xl border border-white/10 bg-white/5 p-6">
          <p className="text-xs uppercase tracking-[0.2em] text-white/40">
            DEPLOYMENT NODES
          </p>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-white/10 bg-black/30 p-5">
              <p className="text-xs uppercase tracking-[0.18em] text-white/40">
                PRODUCTION NODE
              </p>
              <a
                href="https://tkservice.lknzmzd.xyz"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block text-sm text-blue-400 underline"
              >
                tkservice.lknzmzd.xyz
              </a>
              <div className="mt-4 space-y-2 text-sm leading-7 text-white/60">
                <p>→ active warehouse operations</p>
                <p>→ handles live incident processing</p>
              </div>
            </div>

            <div className="rounded-xl border border-white/10 bg-black/30 p-5">
              <p className="text-xs uppercase tracking-[0.18em] text-white/40">
                TEST NODE
              </p>
              <a
                href="https://test.lknzmzd.xyz"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block text-sm text-blue-400 underline"
              >
                test.lknzmzd.xyz
              </a>
              <div className="mt-4 space-y-2 text-sm leading-7 text-white/60">
                <p>→ feature validation</p>
                <p>→ isolated development environment</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 rounded-xl border border-white/10 bg-white/5 p-6">
          <p className="text-xs uppercase tracking-[0.2em] text-white/40">
            SYSTEM EVOLUTION
          </p>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-white/65 md:text-base">
            Planned integration into the core LKNZMZD system interface,
            including embedded UI, real-time processing, and expanded workflow
            automation.
          </p>
        </div>
      </div>
    </main>
  );
};

export default RobotLogParser;