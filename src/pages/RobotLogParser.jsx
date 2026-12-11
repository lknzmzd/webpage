
import { Link } from "react-router-dom";
import NavBar from "../components/Navbar";
import ProjectIntro from "../components/ProjectIntro";

const PUBLIC_URL = "https://tkservice-public.lknzmzd.xyz/";

const capabilities = [
  {
    number: "01",
    title: "Intelligent Log Parsing",
    description:
      "Transforms unstructured robot incident messages into standardized operational records using configurable parsing rules and error templates.",
  },
  {
    number: "02",
    title: "Incident Classification",
    description:
      "Identifies known incident patterns and organizes equipment faults into consistent operational categories.",
  },
  {
    number: "03",
    title: "Data Validation",
    description:
      "Supports preview, manual correction and structural validation before generating the final output.",
  },
  {
    number: "04",
    title: "Shift Intelligence",
    description:
      "Aggregates incident records into shift-level statistics and operational summaries.",
  },
  {
    number: "05",
    title: "Daily Reporting",
    description:
      "Supports standardized daily incident reporting and reduces repetitive manual documentation.",
  },
  {
    number: "06",
    title: "Structured Data Export",
    description:
      "Generates structured TSV output for spreadsheet-based workflows and operational reporting systems.",
  },
];

const workflow = [
  {
    number: "01",
    title: "Input",
    description: "Import or paste raw incident messages.",
  },
  {
    number: "02",
    title: "Parse",
    description: "Extract relevant equipment and incident information.",
  },
  {
    number: "03",
    title: "Classify",
    description: "Apply standardized rules and known incident templates.",
  },
  {
    number: "04",
    title: "Validate",
    description: "Review and correct the structured incident records.",
  },
  {
    number: "05",
    title: "Export",
    description: "Generate TSV output and operational summaries.",
  },
];

const developmentModules = [
  {
    number: "01",
    title: "TK Service",
    subtitle: "Core Incident Processing Engine",
    status: "Live",
    description:
      "The original operational tool developed to simplify repetitive robot incident documentation. Its core capabilities include rule-based parsing, standardized error wording, configurable templates, structured TSV generation and shift statistics.",
    features: [
      "Rule-based parsing",
      "Error templates",
      "TSV generation",
      "Shift statistics",
      "Daily reporting",
    ],
  },
  {
    number: "02",
    title: "Warehouse Incident Analysis",
    subtitle: "Advanced Incident Intelligence",
    status: "Research",
    description:
      "An experimental extension exploring intelligent incident classification, recurring fault analysis, historical records and assisted correction workflows.",
    features: [
      "AI-assisted classification",
      "Incident analytics",
      "Historical analysis",
      "Correction workflows",
      "Reporting research",
    ],
  },
  {
    number: "03",
    title: "ShiftLog",
    subtitle: "Workforce & Reporting Research",
    status: "Prototype",
    description:
      "A related software prototype exploring shift documentation, working-hour management, report templates and structured operational records.",
    features: [
      "Shift documentation",
      "Working-hour tracking",
      "Report templates",
      "Report history",
      "Workforce management",
    ],
  },
];

const roadmap = [
  {
    title: "Advanced Classification",
    description:
      "Expand incident recognition and explore AI-assisted classification for previously unmatched messages.",
  },
  {
    title: "Reporting Automation",
    description:
      "Improve automated report generation and reduce repetitive operational documentation.",
  },
  {
    title: "Historical Intelligence",
    description:
      "Explore recurring fault patterns and long-term incident trends using structured historical data.",
  },
  {
    title: "Platform Integration",
    description:
      "Evaluate future integration opportunities with other LKNZMZD industrial engineering projects.",
  },
];

const SectionHeading = ({ label, title }) => (
  <div className="mb-8">
    <p className="mb-3 text-xs font-medium uppercase tracking-[0.3em] text-[#d4ff00]">
      {label}
    </p>

    <h2 className="text-4xl font-bold text-white">
      {title}
    </h2>
  </div>
);

const LaunchButton = ({ className = "" }) => (
  <a
    href={PUBLIC_URL}
    target="_blank"
    rel="noopener noreferrer"
    className={`inline-flex items-center justify-between gap-8 rounded-xl bg-[#d4ff00] px-6 py-4 text-sm font-bold text-black transition hover:bg-white ${className}`}
  >
    Launch Public Application
    <span aria-hidden="true">↗</span>
  </a>
);

const RobotLogParser = () => {
  return (
    <main className="min-h-screen bg-black text-white">
      <NavBar />

      <ProjectIntro
        category="Industrial Engineering"
        title="Robot Incident Log Parser"
        subtitle="Industrial Incident Processing & Reporting"
        description="An independent industrial engineering project designed to transform raw warehouse robot incident messages into structured operational records, standardized reports and useful incident statistics."
        image="/img/projects/interface.png"
        status="Live"
        imagePosition="center"
      />

      <div className="mx-auto max-w-6xl px-6 pb-16 pt-8 md:px-12">
          {/* Project information */}

          <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">

            {[
              ["PROJECT TYPE", "Engineering Tool"],
              ["ENVIRONMENT", "Warehouse Robotics"],
              ["OUTPUT", "Structured TSV"],
              ["ACCESS", "Public Interface"],
            ].map(([label, value]) => (
              <div
                key={label}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-5"
              >
                <p className="text-[10px] uppercase tracking-[0.2em] text-white/40">
                  {label}
                </p>

                <p className="mt-3 text-sm font-semibold text-white">
                  {value}
                </p>
              </div>
            ))}

          </div>

        <section id="application" className="mt-20 scroll-mt-32">
          <SectionHeading label="01 / Application Preview" title="The Interface." />
          <p className="max-w-3xl leading-8 text-white/55">
            The animated cover shows the actual application interface — an empty incident workspace without live operational records.
            Explore the public application using synthetic or non-confidential example data.
          </p>
          <LaunchButton className="mt-8" />
        </section>

        {/* Problem and solution */}

        <section className="mt-20">
          <SectionHeading
            label="02 / Engineering Objective"
            title="From Raw Data to Clarity."
          />

          <div className="grid gap-5 md:grid-cols-2">

            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-7 md:p-9">
              <p className="text-xs uppercase tracking-[0.25em] text-white/40">
                01 / The Problem
              </p>

              <h3 className="mt-5 text-2xl font-bold">
                Manual incident documentation.
              </h3>

              <p className="mt-5 text-sm leading-8 text-white/55">
                Warehouse incident messages can contain
                inconsistent terminology, unstructured
                equipment information and repetitive
                descriptions. Converting these records
                manually into standardized reports creates
                unnecessary administrative work and increases
                the risk of formatting errors.
              </p>
            </div>

            <div className="rounded-2xl border border-[#d4ff00]/20 bg-[#d4ff00]/[0.025] p-7 md:p-9">
              <p className="text-xs uppercase tracking-[0.25em] text-[#d4ff00]">
                02 / The Solution
              </p>

              <h3 className="mt-5 text-2xl font-bold">
                Structured incident processing.
              </h3>

              <p className="mt-5 text-sm leading-8 text-white/55">
                The Robot Incident Log Parser introduces
                a standardized processing workflow that
                combines rule-based transformation,
                incident classification, manual validation
                and structured output generation within
                a dedicated engineering interface.
              </p>
            </div>

          </div>
        </section>

        {/* Processing workflow */}

        <section className="mt-20">
          <SectionHeading
            label="03 / System Architecture"
            title="Processing Workflow."
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">

            {workflow.map((step) => (
              <div
                key={step.number}
                className="relative rounded-2xl border border-white/10 bg-white/[0.04] p-6"
              >
                <span className="text-xs font-bold tracking-widest text-[#d4ff00]">
                  STEP / {step.number}
                </span>

                <h3 className="mt-6 text-xl font-bold">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-white/50">
                  {step.description}
                </p>
              </div>
            ))}

          </div>
        </section>

        {/* Engineering capabilities */}

        <section className="mt-20">
          <SectionHeading
            label="04 / Engineering Capabilities"
            title="Built for Efficiency."
          />

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">

            {capabilities.map((item) => (
              <article
                key={item.number}
                className="group rounded-2xl border border-white/10 bg-white/[0.04] p-7 transition hover:border-[#d4ff00]/40"
              >
                <p className="text-xs tracking-[0.2em] text-[#d4ff00]">
                  MODULE / {item.number}
                </p>

                <h3 className="mt-6 text-xl font-bold">
                  {item.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-white/55">
                  {item.description}
                </p>
              </article>
            ))}

          </div>
        </section>

        {/* Consolidated project history */}

        <section className="mt-20">
          <SectionHeading
            label="05 / Research & Development"
            title="Project Evolution."
          />

          <p className="mb-10 max-w-3xl text-sm leading-8 text-white/55">
            The project represents a collection of related
            industrial software development efforts. The
            original incident parser is complemented by
            experimental analytics and workforce reporting
            prototypes.
          </p>

          <div className="space-y-5">

            {developmentModules.map((module) => (
              <article
                key={module.number}
                className="rounded-2xl border border-white/10 bg-white/[0.04] p-7 md:p-9"
              >
                <div className="flex flex-wrap items-center justify-between gap-4">

                  <p className="text-xs uppercase tracking-[0.25em] text-[#d4ff00]">
                    Development Module / {module.number}
                  </p>

                  <span
                    className={`rounded-full border px-3 py-1 text-[10px] uppercase tracking-widest ${
                      module.status === "Live"
                        ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-400"
                        : module.status === "Research"
                        ? "border-purple-500/20 bg-purple-500/10 text-purple-400"
                        : "border-yellow-500/20 bg-yellow-500/10 text-yellow-400"
                    }`}
                  >
                    {module.status}
                  </span>

                </div>

                <h3 className="mt-6 text-2xl font-bold md:text-3xl">
                  {module.title}
                </h3>

                <p className="mt-2 text-sm text-white/45">
                  {module.subtitle}
                </p>

                <p className="mt-5 max-w-4xl text-sm leading-8 text-white/60">
                  {module.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">

                  {module.features.map((feature) => (
                    <span
                      key={feature}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-white/60"
                    >
                      {feature}
                    </span>
                  ))}

                </div>
              </article>
            ))}

          </div>

          <p className="mt-5 text-xs leading-6 text-white/35">
            Research and prototype modules are documented
            as related development efforts. Their inclusion
            does not imply that all experimental functionality
            is integrated into the live application.
          </p>
        </section>

        {/* Deployment */}

        <section className="mt-20">
          <SectionHeading
            label="06 / Software Deployment"
            title="Explore the Application."
          />

          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-8 md:p-12">

            <div className="flex flex-wrap items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />

              <span className="text-xs uppercase tracking-[0.2em] text-emerald-400">
                Public Access
              </span>
            </div>

            <h3 className="mt-6 text-3xl font-bold">
              Robot Incident Log Parser
            </h3>

            <p className="mt-4 max-w-2xl text-sm leading-8 text-white/55">
              Explore the public web interface, review the
              incident processing workflow and generate
              structured TSV output using non-confidential
              example records.
            </p>

            <p className="mt-5 break-all text-sm text-[#d4ff00]">
              tkservice-public.lknzmzd.xyz
            </p>

            <LaunchButton className="mt-8" />

          </div>
        </section>

        {/* Future development */}

        <section className="mt-20">
          <SectionHeading
            label="07 / Future Development"
            title="Beyond Parsing."
          />

          <div className="grid gap-5 md:grid-cols-2">

            {roadmap.map((item) => (
              <article
                key={item.title}
                className="rounded-2xl border border-white/10 bg-white/[0.04] p-7"
              >
                <p className="text-[10px] uppercase tracking-[0.25em] text-white/40">
                  Development Direction
                </p>

                <h3 className="mt-4 text-xl font-bold">
                  {item.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-white/55">
                  {item.description}
                </p>
              </article>
            ))}

          </div>
        </section>

        {/* Data privacy */}

        <section className="mt-20 rounded-2xl border border-white/10 bg-white/[0.025] p-7 md:p-10">

          <p className="text-xs uppercase tracking-[0.3em] text-[#d4ff00]">
            08 / Data & Operational Boundaries
          </p>

          <h2 className="mt-5 text-2xl font-bold md:text-3xl">
            Engineering with responsibility.
          </h2>

          <p className="mt-5 max-w-4xl text-sm leading-8 text-white/55">
            This portfolio documents the software architecture
            and engineering objectives of the project.
            Confidential operational records, employee
            information, internal infrastructure and access
            credentials are intentionally excluded.
          </p>

          <p className="mt-4 max-w-4xl text-sm leading-8 text-white/55">
            Visitors should use synthetic or non-confidential
            data when exploring the public application.
            The software is an incident documentation and
            reporting tool, not a robot control system.
          </p>

        </section>

        {/* Footer */}

        <section className="mt-20 border-t border-white/10 pt-10">

          <p className="text-xs uppercase tracking-[0.3em] text-white/40">
            Independent Engineering Project
          </p>

          <h2 className="mt-4 text-3xl font-bold">
            Designed & Developed by LKNZMZD.
          </h2>

          <div className="mt-8 flex flex-wrap gap-4">

            <Link
              to="/projects"
              className="inline-flex rounded-full border border-white/20 px-6 py-3 text-sm transition hover:bg-white hover:text-black"
            >
              ← Back to Projects
            </Link>

            <Link
              to="/tools"
              className="inline-flex rounded-full border border-white/20 px-6 py-3 text-sm transition hover:bg-white hover:text-black"
            >
              Explore Tools →
            </Link>

          </div>

        </section>

      </div>
    </main>
  );
};

export default RobotLogParser;
