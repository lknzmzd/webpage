import { Link } from "react-router-dom";
import NavBar from "../components/Navbar";
import ProjectIntro from "../components/ProjectIntro";

const features = [
  {
    number: "01",
    title: "AI Content Generation",
    description:
      "Generate structured content ideas, captions and publishing concepts through AI-assisted workflows.",
  },
  {
    number: "02",
    title: "Content Approval",
    description:
      "Review, approve or reject generated content before it enters the production and publishing pipeline.",
  },
  {
    number: "03",
    title: "Image Production",
    description:
      "Coordinate visual content generation and prepare media assets for social media distribution.",
  },
  {
    number: "04",
    title: "Media Storage",
    description:
      "Manage generated media assets and prepare them for external storage and publishing.",
  },
  {
    number: "05",
    title: "Publishing Automation",
    description:
      "Manage scheduled Instagram posts through an automated publishing queue and track execution status.",
  },
  {
    number: "06",
    title: "Token Management",
    description:
      "Monitor Instagram account connectivity, access token expiration and publishing authorization.",
  },
];

const workflow = [
  "Content Generation",
  "Human Approval",
  "Image Production",
  "Media Storage",
  "Publishing Queue",
  "Instagram Publishing",
];

const architecture = [
  {
    title: "Management Interface",
    description:
      "Central dashboard for content management, approval, monitoring and operational control.",
  },
  {
    title: "AI Generation Layer",
    description:
      "AI-assisted content creation and visual production workflows.",
  },
  {
    title: "Automation Engine",
    description:
      "Scheduled execution, publishing queues and processing status management.",
  },
  {
    title: "External Integrations",
    description:
      "Media storage and Instagram publishing integration through authorized services.",
  },
];

const roadmap = [
  "Improved token renewal and authentication",
  "Multi-account management",
  "Advanced content scheduling",
  "Content performance analytics",
  "AI-assisted content strategy",
  "Production reliability improvements",
];

const InstagramAIManager = () => {
  return (
    <main className="min-h-screen bg-black text-white">
      <NavBar />

      <ProjectIntro
        category="Artificial Intelligence"
        title="Instagram AI Manager"
        subtitle="AI-Powered Social Media Automation"
        description="An independent experimental software platform designed to coordinate AI-assisted content generation, human approval, visual production, media storage and automated social media publishing through a unified management interface."
        image="/img/projects/instagram-ai-manager.png"
        status="Prototype"
        imagePosition="center"
      />

      <section className="mx-auto max-w-6xl px-6 pb-16 pt-8 md:px-12">

        {/* Application Buttons */}

        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href="https://ai.lknzmzd.xyz/"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-[#d4ff00] px-7 py-4 text-sm font-semibold text-black transition hover:bg-white"
          >
            Launch Application ↗
          </a>

          <a
            href="#system-overview"
            className="rounded-full border border-white/20 px-7 py-4 text-sm font-medium text-white transition hover:border-[#d4ff00] hover:text-[#d4ff00]"
          >
            Explore System ↓
          </a>
        </div>

        {/* Project Information */}

        <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[
            ["PROJECT TYPE", "Software Platform"],
            ["CATEGORY", "Artificial Intelligence"],
            ["STATUS", "Prototype"],
            ["ENVIRONMENT", "Web Application"],
          ].map(([label, value]) => (
            <div
              key={label}
              className="rounded-xl border border-white/10 bg-white/[0.03] p-5"
            >
              <p className="text-[10px] uppercase tracking-[0.2em] text-white/40">
                {label}
              </p>

              <p className="mt-3 text-sm font-medium text-white">
                {value}
              </p>
            </div>
          ))}
        </div>

        {/* System Overview */}

        <section
          id="system-overview"
          className="mt-20 scroll-mt-32"
        >
          <p className="text-xs uppercase tracking-[0.3em] text-[#d4ff00]">
            01 / System Overview
          </p>

          <h2 className="mt-5 text-4xl font-bold">
            Beyond manual publishing.
          </h2>

          <p className="mt-6 max-w-3xl leading-8 text-white/50">
            Instagram AI Manager explores how artificial
            intelligence and software automation can reduce
            repetitive content management tasks while preserving
            human oversight throughout the publishing process.
            The system connects multiple stages of content
            production within a single operational workspace.
          </p>
        </section>

        {/* Core Capabilities */}

        <section className="mt-20">
          <p className="text-xs uppercase tracking-[0.3em] text-[#d4ff00]">
            02 / Core Capabilities
          </p>

          <h2 className="mt-5 text-4xl font-bold">
            System capabilities.
          </h2>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {features.map((feature) => (
              <div
                key={feature.number}
                className="rounded-2xl border border-white/10 bg-white/[0.04] p-7 transition hover:border-[#d4ff00]/40"
              >
                <span className="text-sm font-semibold text-[#d4ff00]">
                  {feature.number}
                </span>

                <h3 className="mt-5 text-xl font-semibold">
                  {feature.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-white/50">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Automation Workflow */}

        <section className="mt-20">
          <p className="text-xs uppercase tracking-[0.3em] text-[#d4ff00]">
            03 / Automation Pipeline
          </p>

          <h2 className="mt-5 text-4xl font-bold">
            From idea to publication.
          </h2>

          <p className="mt-5 max-w-3xl leading-7 text-white/50">
            A structured content production pipeline connecting
            generation, approval, media preparation and publishing.
          </p>

          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
            {workflow.map((step, index) => (
              <div
                key={step}
                className="rounded-xl border border-white/10 bg-white/[0.04] p-5"
              >
                <span className="text-xs text-[#d4ff00]">
                  STEP {String(index + 1).padStart(2, "0")}
                </span>

                <h3 className="mt-4 text-sm font-semibold leading-6">
                  {step}
                </h3>
              </div>
            ))}
          </div>
        </section>

        {/* System Architecture */}

        <section className="mt-20">
          <p className="text-xs uppercase tracking-[0.3em] text-[#d4ff00]">
            04 / System Architecture
          </p>

          <h2 className="mt-5 text-4xl font-bold">
            Modular by design.
          </h2>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {architecture.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-white/10 bg-white/[0.04] p-7"
              >
                <h3 className="text-xl font-semibold">
                  {item.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-white/50">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Development Status */}

        <section className="mt-20">
          <p className="text-xs uppercase tracking-[0.3em] text-[#d4ff00]">
            05 / Development Status
          </p>

          <h2 className="mt-5 text-4xl font-bold">
            Current development.
          </h2>

          <div className="mt-10 rounded-2xl border border-white/10 bg-white/[0.04] p-8">
            <span className="rounded-full border border-yellow-400/20 bg-yellow-400/10 px-4 py-2 text-xs text-yellow-400">
              ● Experimental Prototype
            </span>

            <p className="mt-6 max-w-3xl leading-8 text-white/60">
              The project includes a working management interface,
              content approval functionality, automation queues
              and publishing history. Current live publishing
              depends on valid Instagram authorization and
              external service availability.
            </p>

            <p className="mt-4 text-sm leading-7 text-white/40">
              This platform remains an independent research and
              development project and is not presented as a
              production-ready commercial service.
            </p>
          </div>
        </section>

        {/* Roadmap */}

        <section className="mt-20">
          <p className="text-xs uppercase tracking-[0.3em] text-[#d4ff00]">
            06 / Future Development
          </p>

          <h2 className="mt-5 text-4xl font-bold">
            Development roadmap.
          </h2>

          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {roadmap.map((item, index) => (
              <div
                key={item}
                className="flex items-center gap-5 rounded-xl border border-white/10 bg-white/[0.04] p-5"
              >
                <span className="text-xs font-semibold text-[#d4ff00]">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <p className="text-sm text-white/70">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Final Application Section */}

        <section className="mt-20 rounded-3xl border border-white/10 bg-white/[0.04] px-8 py-14 md:p-14">
          <p className="text-xs uppercase tracking-[0.3em] text-[#d4ff00]">
            LKNZMZD LAB / AI Research
          </p>

          <h2 className="mt-5 text-4xl font-bold">
            Intelligence meets automation.
          </h2>

          <p className="mt-5 max-w-2xl leading-7 text-white/50">
            Explore the experimental Instagram AI Manager
            application and its content automation workspace.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="https://ai.lknzmzd.xyz/"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-[#d4ff00] px-7 py-4 text-sm font-semibold text-black transition hover:bg-white"
            >
              Open Application ↗
            </a>

            <Link
              to="/projects"
              className="rounded-full border border-white/20 px-7 py-4 text-sm text-white transition hover:border-[#d4ff00]"
            >
              All Projects
            </Link>
          </div>
        </section>


        <section className="mt-20">
        <p className="mb-4 text-xs uppercase tracking-[0.3em] text-[#d4ff00]">
            Real-World Experiment / 01
        </p>

        <h2 className="mb-8 text-4xl font-bold text-white md:text-5xl">
            MORTAENA<span className="text-[#d4ff00]">.</span>
        </h2>

        <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-8 md:p-10">
            <p className="mb-3 text-xl font-semibold text-white">
            AI-Powered Social Media Experiment
            </p>

            <p className="leading-relaxed text-white/60">
            MORTAENA is an experimental Instagram account used as a
            real-world testing environment for the LKNZMZD Instagram
            AI Manager.
            </p>

            <p className="mt-4 leading-relaxed text-white/60">
            All published content on this account was generated and
            published through our AI-powered automation system.
            The experiment explores automated content creation,
            visual production, scheduling, and social media publishing.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {[
                "AI Content Generation",
                "Automated Image Production",
                "Content Scheduling",
                "Automated Publishing",
            ].map((item) => (
                <div
                key={item}
                className="rounded-xl border border-white/10 bg-black/30 p-4 text-sm text-white/80"
                >
                <span className="mr-3 text-[#d4ff00]">✓</span>
                {item}
                </div>
            ))}
            </div>

            <a
            href="https://www.instagram.com/mortaena/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-8 rounded-xl bg-[#d4ff00] px-6 py-4 text-sm font-bold text-black transition hover:bg-white"
            >
            Explore @mortaena
            <span>↗</span>
            </a>

            <p className="mt-5 text-xs text-white/40">
            Experimental account operated through LKNZMZD AI infrastructure.
            </p>
        </div>
        </section>


        {/* Footer */}

        <footer className="mt-20 border-t border-white/10 pt-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs uppercase tracking-[0.2em] text-white/30">
              LKNZMZD — Independent Engineering & Research
            </p>

            <p className="text-xs text-white/30">
              © {new Date().getFullYear()} LKNZMZD
            </p>
          </div>
        </footer>

      </section>
    </main>
  );
};

export default InstagramAIManager;