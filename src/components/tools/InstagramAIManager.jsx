import NavBar from "../Navbar";

const InstagramAIManager = () => {
  return (
    <main className="min-h-screen bg-black px-6 py-24 text-white md:px-10">
      <NavBar />

      <div className="mx-auto max-w-5xl">
        <p className="mb-3 text-sm uppercase tracking-[0.2em] text-white/45">
          LKNZMZD / Tooling Layer / TL-04
        </p>

        <h1 className="text-4xl font-bold md:text-6xl">
          Instagram AI Manager
        </h1>

        <p className="mt-6 max-w-3xl text-base leading-7 text-white/70 md:text-lg">
          Internal content automation module for generating, preparing, and
          publishing Instagram posts through AI-assisted workflows. Connects
          content strategy, media generation, storage handling, and API-based
          publishing into a continuous operational pipeline.
        </p>

        {/* SYSTEM META */}
        <div className="mt-8 grid gap-3 md:grid-cols-2 xl:grid-cols-5">
          <div className="rounded-xl border border-white/10 bg-white/5 p-4">
            <p className="text-[11px] uppercase tracking-[0.18em] text-white/40">
              MODULE ID
            </p>
            <p className="mt-2 text-sm font-medium text-white">TL-04</p>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/5 p-4">
            <p className="text-[11px] uppercase tracking-[0.18em] text-white/40">
              SYSTEM LAYER
            </p>
            <p className="mt-2 text-sm font-medium text-white">TOOLING</p>
          </div>

          <div className="rounded-xl border border-purple-400/20 bg-purple-400/10 p-4">
            <p className="text-[11px] uppercase tracking-[0.18em] text-purple-300/70">
              STATUS
            </p>
            <p className="mt-2 text-sm font-medium text-purple-300">
              ACTIVE
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/5 p-4">
            <p className="text-[11px] uppercase tracking-[0.18em] text-white/40">
              ENV
            </p>
            <p className="mt-2 text-sm font-medium text-white">
              SOCIAL MEDIA SYSTEM
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/5 p-4">
            <p className="text-[11px] uppercase tracking-[0.18em] text-white/40">
              PIPELINE STATE
            </p>
            <p className="mt-2 text-sm font-medium text-white">
              DEPLOYMENT IN PROGRESS
            </p>
          </div>
        </div>

        {/* ACTION BUTTONS */}
        <div className="mt-10 flex flex-wrap gap-4">
          {/* AI SYSTEM */}
          <a
            href="https://ai.lknzmzd.xyz"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition hover:bg-white/80"
          >
            Launch AI Pipeline
          </a>

          {/* INSTAGRAM OUTPUT */}
          <a
            href="https://www.instagram.com/mortaena/"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-pink-400/20 bg-pink-500/10 px-6 py-3 text-sm font-medium text-pink-300 transition hover:border-pink-300/40 hover:bg-pink-500/20"
          >
            View Instagram Output
          </a>

          {/* STATUS TAG */}
          <span className="rounded-full border border-purple-400/20 bg-purple-500/10 px-6 py-3 text-sm font-medium text-purple-300">
            External Node • AI System • Live Pipeline
          </span>
        </div>

        {/* SYSTEM POSITION + ROLE */}
        <div className="mt-16 grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-white/10 bg-white/5 p-6">
            <p className="text-xs uppercase tracking-[0.2em] text-white/40">
              SYSTEM POSITION
            </p>
            <p className="mt-4 text-sm leading-7 text-white/65 md:text-base">
              → Content automation and publishing layer for external brand output
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/5 p-6">
            <p className="text-xs uppercase tracking-[0.2em] text-white/40">
              SYSTEM ROLE
            </p>
            <p className="mt-4 text-sm leading-7 text-white/65 md:text-base">
              Transforms content strategy into automated Instagram output. Acts
              as a bridge between AI generation, media preparation, storage
              systems, and platform-level publishing workflows.
            </p>
          </div>
        </div>

        {/* OUTPUT FLOW */}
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
                <p>→ posting schedule</p>
                <p>→ content strategy</p>
                <p>→ API credentials</p>
              </div>
            </div>

            <div className="rounded-xl border border-white/10 bg-black/30 p-5">
              <p className="text-xs uppercase tracking-[0.18em] text-white/40">
                PROCESSING
              </p>
              <div className="mt-4 space-y-3 text-sm text-white/65">
                <p>→ generate captions and prompts</p>
                <p>→ create media assets</p>
                <p>→ upload to storage</p>
                <p>→ trigger publish flow</p>
              </div>
            </div>

            <div className="rounded-xl border border-white/10 bg-black/30 p-5">
              <p className="text-xs uppercase tracking-[0.18em] text-white/40">
                OUTPUT
              </p>
              <div className="mt-4 space-y-3 text-sm text-white/65">
                <p>→ published Instagram posts</p>
                <p>→ content queue</p>
                <p>→ system logs</p>
              </div>
            </div>
          </div>
        </div>

        {/* CORE COMPONENTS */}
        <div className="mt-16 grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-white/10 bg-white/5 p-6">
            <p className="text-xs uppercase tracking-[0.18em] text-white/40">
              CONTENT GENERATION
            </p>
            <p className="mt-3 text-sm leading-7 text-white/65">
              Generates captions, hooks, hashtags, and visual prompts aligned
              with system-level content strategy.
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/5 p-6">
            <p className="text-xs uppercase tracking-[0.18em] text-white/40">
              MEDIA PIPELINE
            </p>
            <p className="mt-3 text-sm leading-7 text-white/65">
              Handles creation, formatting, and preparation of visual assets for
              publishing.
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/5 p-6">
            <p className="text-xs uppercase tracking-[0.18em] text-white/40">
              API PUBLISHING
            </p>
            <p className="mt-3 text-sm leading-7 text-white/65">
              Connects system output to Instagram via API-based publishing and
              automation logic.
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/5 p-6">
            <p className="text-xs uppercase tracking-[0.18em] text-white/40">
              AUTOMATION CONTROL
            </p>
            <p className="mt-3 text-sm leading-7 text-white/65">
              Manages scheduling, queue handling, token lifecycle, and system
              reliability.
            </p>
          </div>
        </div>

        {/* DEPLOYMENT */}
        <div className="mt-16 rounded-xl border border-white/10 bg-white/5 p-6">
          <p className="text-xs uppercase tracking-[0.2em] text-white/40">
            DEPLOYMENT NODES
          </p>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-white/10 bg-black/30 p-5">
              <p className="text-xs uppercase tracking-[0.18em] text-white/40">
                AI EXECUTION NODE
              </p>
              <p className="mt-3 text-sm text-white/70">
                ai.lknzmzd.xyz
              </p>
              <div className="mt-4 space-y-2 text-sm text-white/60">
                <p>→ automation engine</p>
                <p>→ scheduled publishing</p>
              </div>
            </div>

            <div className="rounded-xl border border-white/10 bg-black/30 p-5">
              <p className="text-xs uppercase tracking-[0.18em] text-white/40">
                OUTPUT CHANNEL
              </p>
              <p className="mt-3 text-sm text-white/70">
                instagram.com/mortaena
              </p>
              <div className="mt-4 space-y-2 text-sm text-white/60">
                <p>→ live content feed</p>
                <p>→ public-facing output</p>
              </div>
            </div>
          </div>
        </div>

        {/* FUTURE */}
        <div className="mt-16 rounded-xl border border-white/10 bg-white/5 p-6">
          <p className="text-xs uppercase tracking-[0.2em] text-white/40">
            SYSTEM EVOLUTION
          </p>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-white/65 md:text-base">
            Planned upgrades include full automation scheduling, approval queue,
            live system metrics, publishing analytics, and integration into the
            LKNZMZD system dashboard.
          </p>
        </div>
      </div>
    </main>
  );
};

export default InstagramAIManager;