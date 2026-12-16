import NavBar from "../components/Navbar";
import { Link } from "react-router-dom";
import EcosystemLinks from "../components/EcosystemLinks";

const AboutPage = () => (
  <main className="min-h-screen bg-black text-white">
    <NavBar />

    <div className="mx-auto max-w-6xl px-6 pb-16 pt-32 md:px-12 md:pt-40">

      {/* Page Header */}
      <header className="border-b border-white/10 pb-12">
        <p className="text-xs uppercase tracking-[0.3em] text-[#d4ff00]">
          LKNZMZD / About
        </p>

        <h1 className="mt-7 font-zentry text-4xl font-black uppercase leading-[0.95] tracking-tight sm:text-6xl lg:text-8xl">
          Engineering without
          <br />
          <span className="text-[#d4ff00]">boundaries.</span>
        </h1>

        <p className="mt-8 max-w-3xl text-lg leading-relaxed text-white/60">
          An independent engineering initiative founded by Ilkin Azimzade, exploring robotics,
          artificial intelligence, industrial automation and digital systems.
        </p>
      </header>

      {/* Founder / Professional identity */}
      <section aria-labelledby="founder-heading" className="mt-12 grid gap-8 rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:grid-cols-[160px_1fr] md:p-8">
        <img
          src="https://www.lknzmzd.net/assets/profile.jpg"
          alt="Official professional portrait of Ilkin Azimzade, founder of LKNZMZD"
          width="853"
          height="936"
          loading="lazy"
          decoding="async"
          className="w-full max-w-[160px] rounded-xl border border-white/10 object-cover"
        />
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-[#d4ff00]">Founder / Engineering</p>
          <h2 id="founder-heading" className="mt-3 text-3xl font-bold">Ilkin Azimzade</h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-white/60">
            Ilkin Azimzade is a Germany-based warehouse automation and robotics specialist and the founder of LKNZMZD.
            His independent engineering work explores autonomous mobile robots, applied AI, operational software,
            embedded systems and physical robotics prototypes.
          </p>
          <div className="mt-5 flex flex-wrap gap-4 text-sm">
            <a className="text-[#d4ff00] underline underline-offset-4" href="https://www.lknzmzd.net/">Professional portfolio</a>
            <a className="text-[#d4ff00] underline underline-offset-4" href="https://github.com/lknzmzd">GitHub projects</a>
            <a className="text-[#d4ff00] underline underline-offset-4" href="https://www.linkedin.com/in/lknzmzd/">LinkedIn profile</a>
          </div>
        </div>
      </section>

      {/* 01 / Engineering Identity */}
      <section className="mt-16 md:mt-20">
        <p className="text-xs uppercase tracking-[0.3em] text-[#d4ff00]">
          01 / Engineering Identity
        </p>

        <h2 className="mt-4 text-3xl font-bold md:text-4xl">
          Built with purpose.
        </h2>

        <p className="mt-6 max-w-4xl leading-relaxed text-white/60">
          LKNZMZD connects software with physical engineering through
          practical tools, experiments and intentional design.
        </p>

        <div className="mt-8 grid gap-5 md:grid-cols-2">

          <article className="rounded-2xl border border-white/10 bg-white/[0.04] p-7">
            <p className="text-xs text-[#d4ff00]">/ 01</p>

            <h3 className="mt-4 text-2xl font-bold">
              Robotics
            </h3>

            <p className="mt-6 max-w-4xl leading-relaxed text-white/60">
              Physical prototypes, embedded control and mechanical
              systems.
            </p>
          </article>

          <article className="rounded-2xl border border-white/10 bg-white/[0.04] p-7">
            <p className="text-xs text-[#d4ff00]">/ 02</p>

            <h3 className="mt-4 text-2xl font-bold">
              Artificial Intelligence
            </h3>

            <p className="mt-6 max-w-4xl leading-relaxed text-white/60">
              Experimental intelligent assistants and content
              automation.
            </p>
          </article>

          <article className="rounded-2xl border border-white/10 bg-white/[0.04] p-7">
            <p className="text-xs text-[#d4ff00]">/ 03</p>

            <h3 className="mt-4 text-2xl font-bold">
              Industrial Automation
            </h3>

            <p className="mt-6 max-w-4xl leading-relaxed text-white/60">
              Read-only monitoring, incident processing and practical
              operational tools.
            </p>
          </article>

          <article className="rounded-2xl border border-white/10 bg-white/[0.04] p-7">
            <p className="text-xs text-[#d4ff00]">/ 04</p>

            <h3 className="mt-4 text-2xl font-bold">
              Digital Systems
            </h3>

            <p className="mt-6 max-w-4xl leading-relaxed text-white/60">
              Interactive web experiences and modular software
              infrastructure.
            </p>
          </article>

        </div>
      </section>

      {/* 02 / Engineering Philosophy */}
      <section className="mt-16 md:mt-20">
        <p className="text-xs uppercase tracking-[0.3em] text-[#d4ff00]">
          02 / Engineering Philosophy
        </p>

        <h2 className="mt-4 text-3xl font-bold md:text-4xl">
          Build. Test. Refine.
        </h2>

        <div className="mt-8 grid gap-5 md:grid-cols-2">

          <article className="rounded-2xl border border-white/10 bg-white/[0.04] p-7">
            <p className="text-xs text-[#d4ff00]">/ 01</p>

            <h3 className="mt-4 text-2xl font-bold">
              Build
            </h3>

            <p className="mt-6 max-w-4xl leading-relaxed text-white/60">
              Develop functional systems with modular architecture.
            </p>
          </article>

          <article className="rounded-2xl border border-white/10 bg-white/[0.04] p-7">
            <p className="text-xs text-[#d4ff00]">/ 02</p>

            <h3 className="mt-4 text-2xl font-bold">
              Test
            </h3>

            <p className="mt-6 max-w-4xl leading-relaxed text-white/60">
              Evaluate behavior and limitations through practical
              experimentation.
            </p>
          </article>

          <article className="rounded-2xl border border-white/10 bg-white/[0.04] p-7">
            <p className="text-xs text-[#d4ff00]">/ 03</p>

            <h3 className="mt-4 text-2xl font-bold">
              Refine
            </h3>

            <p className="mt-6 max-w-4xl leading-relaxed text-white/60">
              Improve reliability, usability and design through
              continuous iteration.
            </p>
          </article>

        </div>
      </section>

      {/* 03 / Platform Purpose */}
      <section className="mt-16 md:mt-20">
        <p className="text-xs uppercase tracking-[0.3em] text-[#d4ff00]">
          03 / Platform Purpose
        </p>

        <h2 className="mt-4 text-3xl font-bold md:text-4xl">
          One evolving ecosystem.
        </h2>

        <p className="mt-6 max-w-4xl leading-relaxed text-white/60">
          Explore engineering projects or access connected applications,
          subject to their access restrictions.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">

          <Link
            to="/projects"
            className="inline-flex rounded-xl bg-[#d4ff00] px-6 py-4 text-sm font-bold text-black transition hover:bg-white"
          >
            Explore Projects ↗
          </Link>

          <Link
            to="/tools"
            className="inline-flex rounded-xl bg-[#d4ff00] px-6 py-4 text-sm font-bold text-black transition hover:bg-white"
          >
            Engineering Tools ↗
          </Link>

        </div>
      </section>

      {/* 04 / Long-Term Vision */}
      <section className="mt-16 md:mt-20">
        <p className="text-xs uppercase tracking-[0.3em] text-[#d4ff00]">
          04 / Long-Term Vision
        </p>

        <h2 className="mt-4 text-3xl font-bold md:text-4xl">
          From experiments to products.
        </h2>

        <p className="mt-6 max-w-4xl leading-relaxed text-white/60">
          The objective is to develop an independent ecosystem of
          robotics, intelligent software and original automation
          products, evolving from prototypes toward reliable real-world
          applications.
        </p>

        <div className="mt-8">
          <Link
            to="/contact"
            className="inline-flex rounded-xl bg-[#d4ff00] px-6 py-4 text-sm font-bold text-black transition hover:bg-white"
          >
            Get in Touch ↗
          </Link>
        </div>
      </section>

      {/* 05 / Connected LKNZMZD Platforms */}
      <EcosystemLinks />

      {/* Footer */}
      <footer className="mt-20 border-t border-white/10 pt-8 text-xs text-white/40">
        LKNZMZD — Independent Engineering &amp; Digital Systems
      </footer>

    </div>
  </main>
);

export default AboutPage;
