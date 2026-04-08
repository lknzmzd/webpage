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
          publishing Instagram posts through AI-assisted workflows. Designed to
          connect content strategy, media generation, storage handling, and
          API-based publishing into a repeatable operational pipeline.
        </p>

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

        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href="https://lknzmzd.com/tools"
            className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition hover:bg-white/80"
          >
            Return to Tooling Layer
          </a>

          <span className="rounded-full border border-white/20 px-6 py-3 text-sm font-medium text-white/70">
            Queue Ready • API Linked • Publishing Pending
          </span>
        </div>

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
              This module transforms content strategy into scheduled Instagram
              output. It acts as an operational bridge between AI prompt
              generation, media creation, asset storage, and automated platform
              publishing.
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
                <p>→ receives posting schedule</p>
                <p>→ accepts content strategy and prompt logic</p>
                <p>→ uses account tokens and publishing configuration</p>
              </div>
            </div>

            <div className="rounded-xl border border-white/10 bg-black/30 p-5">
              <p className="text-xs uppercase tracking-[0.18em] text-white/40">
                PROCESSING
              </p>
              <div className="mt-4 space-y-3 text-sm text-white/65">
                <p>→ generates captions and visual prompts</p>
                <p>→ creates or prepares media assets</p>
                <p>→ uploads assets to storage</p>
                <p>→ triggers Instagram publishing workflow</p>
              </div>
            </div>

            <div className="rounded-xl border border-white/10 bg-black/30 p-5">
              <p className="text-xs uppercase tracking-[0.18em] text-white/40">
                OUTPUT
              </p>
              <div className="mt-4 space-y-3 text-sm text-white/65">
                <p>→ published Instagram posts</p>
                <p>→ reusable content queue</p>
                <p>→ media asset records and publishing logs</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-white/10 bg-white/5 p-6">
            <p className="text-xs uppercase tracking-[0.18em] text-white/40">
              CONTENT GENERATION
            </p>
            <p className="mt-3 text-sm leading-7 text-white/65">
              Produces captions, hashtags, prompt structures, and post concepts
              aligned with the active content strategy of the system.
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/5 p-6">
            <p className="text-xs uppercase tracking-[0.18em] text-white/40">
              MEDIA PIPELINE
            </p>
            <p className="mt-3 text-sm leading-7 text-white/65">
              Prepares image or video assets for publication through generation,
              export, formatting, and storage-ready processing steps.
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/5 p-6">
            <p className="text-xs uppercase tracking-[0.18em] text-white/40">
              API PUBLISHING
            </p>
            <p className="mt-3 text-sm leading-7 text-white/65">
              Connects prepared media to the Instagram publishing flow through
              authenticated API requests and controlled posting logic.
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/5 p-6">
            <p className="text-xs uppercase tracking-[0.18em] text-white/40">
              AUTOMATION CONTROL
            </p>
            <p className="mt-3 text-sm leading-7 text-white/65">
              Supports scheduled posting, queue management, token maintenance,
              and logging for stable day-to-day publishing operations.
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
                DEVELOPMENT NODE
              </p>
              <p className="mt-3 text-sm text-white/70">
                Local / GitHub / staging environment
              </p>
              <div className="mt-4 space-y-2 text-sm leading-7 text-white/60">
                <p>→ content workflow testing</p>
                <p>→ storage and publishing validation</p>
              </div>
            </div>

            <div className="rounded-xl border border-white/10 bg-black/30 p-5">
              <p className="text-xs uppercase tracking-[0.18em] text-white/40">
                PRODUCTION NODE
              </p>
              <p className="mt-3 text-sm text-white/70">
                Cloudflare deployment target
              </p>
              <div className="mt-4 space-y-2 text-sm leading-7 text-white/60">
                <p>→ scheduled automation execution</p>
                <p>→ live post publishing and monitoring</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 rounded-xl border border-white/10 bg-white/5 p-6">
          <p className="text-xs uppercase tracking-[0.2em] text-white/40">
            SYSTEM EVOLUTION
          </p>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-white/65 md:text-base">
            Planned expansion includes full scheduling automation, approval
            queue logic, token refresh handling, publish-state tracking, and
            deeper integration into the broader LKNZMZD operational system.
          </p>
        </div>
      </div>
    </main>
  );
};

export default InstagramAIManager;