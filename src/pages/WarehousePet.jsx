import { Link } from "react-router-dom";
import NavBar from "../components/Navbar";
import ProjectIntro from "../components/ProjectIntro";

const platforms = [
  {
    id: "01",
    title: "Warehouse Pet",
    subtitle: "Desktop Application & Release Portal",
    description:
      "A Windows desktop monitoring companion with robot alerts, configurable interfaces, controlled software distribution and version management.",
    image: "/img/projects/warehouse-pet/release-portal.png",
    url: "https://jdwarehousepet.lknzmzd.com",
    button: "Visit Release Portal",
    access: "Authorized Downloads",
  },
  {
    id: "02",
    title: "JDPet",
    subtitle: "Central Operations Workspace",
    description:
      "A private workspace connecting authorized technicians with incident history, location analytics and shared operational information.",
    image: "/img/projects/warehouse-pet/workspace.png",
    url: "https://jdpet.lknzmzd.com",
    button: "Visit Workspace",
    access: "Invitation Only",
  },
];

const capabilities = [
  {
    id: "01",
    title: "Robot & Conveyor Monitoring",
    description:
      "Read-only monitoring of observed robot faults, conveyor alerts and operational events.",
  },
  {
    id: "02",
    title: "Incident Management",
    description:
      "Structured incident records, fault history, assignment workflows and verification support.",
  },
  {
    id: "03",
    title: "Maintenance Intelligence",
    description:
      "Analysis of recurring faults, incident frequencies and recorded operational patterns.",
  },
  {
    id: "04",
    title: "Team Coordination",
    description:
      "Shared technician workflows, assistance requests, team communication and incident ownership.",
  },
  {
    id: "05",
    title: "Mobile Notifications",
    description:
      "Remote awareness of relevant incidents and team events through configurable notifications.",
  },
  {
    id: "06",
    title: "Collector Infrastructure",
    description:
      "Data collection and synchronization infrastructure designed to improve monitoring continuity.",
  },
  {
    id: "07",
    title: "Multilingual Interface",
    description:
      "English and Chinese interface support for international operational teams.",
  },
  {
    id: "08",
    title: "Release Management",
    description:
      "Controlled software distribution, verified release manifests and private update access.",
  },
  {
    id: "09",
    title: "Desktop Companion",
    description:
      "Customizable animated desktop pets, configurable alarm sounds and background monitoring.",
  },
];

const architecture = [
  {
    title: "Observation Layer",
    description:
      "Read-only observation of available warehouse system information.",
  },
  {
    title: "Collection Layer",
    description:
      "Collection, normalization and synchronization of observed events.",
  },
  {
    title: "Central Service",
    description:
      "Authorized access to shared records and operational information.",
  },
  {
    title: "Presentation Layer",
    description:
      "Desktop interfaces, web workspace and notification delivery.",
  },
];

const SafeImage = ({ src, alt }) => (
  <img
    src={src}
    alt={alt}
    loading="lazy"
    onError={(event) => {
      event.currentTarget.style.display = "none";
    }}
    className="h-full w-full object-contain"
  />
);

const WarehousePet = () => {
  return (
    <main className="min-h-screen bg-black text-white">
      <NavBar />

      <ProjectIntro
        category="Industrial Robotics / Software Engineering"
        title="Warehouse Pet"
        subtitle="Industrial Robotics Monitoring & Operational Intelligence Platform"
        description="Warehouse Pet is an independent monitoring companion designed to improve operational visibility, incident awareness and technician coordination through connected desktop and web-based software."
        image="/img/projects/warehouse-pet/cover.png"
        status="Released"
        imagePosition="center"
      />

      <div className="mx-auto max-w-6xl px-6 pb-16 pt-8 md:px-12">
        <section className="mb-20 grid grid-cols-2 gap-4 md:grid-cols-4">
          {[
            ["Status", "Released"],
            ["Featured Release", "v6.2.3"],
            ["Access", "Private Access"],
            ["Monitoring", "Read-Only"],
          ].map(([label, value]) => (
            <div key={label} className="rounded-xl border border-white/10 bg-white/[0.04] p-5">
              <p className="text-[10px] uppercase tracking-[0.2em] text-white/40">{label}</p>
              <p className="mt-3 text-sm font-semibold text-white">{value}</p>
            </div>
          ))}
        </section>

        {/* System summary */}

        <section className="mb-20 grid grid-cols-2 gap-3 lg:grid-cols-4">

          {[
            ["01", "Desktop Application"],
            ["02", "Central Workspace"],
            ["03", "Mobile Notifications"],
            ["04", "Release Infrastructure"],
          ].map(([number, label]) => (
            <div
              key={number}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 md:p-7"
            >
              <p className="text-3xl font-bold md:text-5xl">
                {number}
              </p>

              <p className="mt-4 text-xs uppercase tracking-widest text-white/50">
                {label}
              </p>
            </div>
          ))}

        </section>

        {/* Project overview */}
        <div className="mb-8">
          <p className="text-xs uppercase tracking-[0.3em] text-[#d4ff00]">01 / Project Overview</p>
          <h2 className="mt-4 text-3xl font-bold uppercase md:text-5xl">Connected Operations.</h2>
        </div>

        <section className="mb-20 grid gap-6 md:grid-cols-2">

          <div className="rounded-3xl border border-white/10 bg-white/5 p-7">

            <p className="text-xs uppercase tracking-widest text-[#d4ff00]">
              The Problem
            </p>

            <h2 className="mt-4 text-3xl font-bold">
              Operational Visibility
            </h2>

            <p className="mt-5 text-sm leading-7 text-white/60">
              Industrial robotics environments generate
              operational events that require continuous
              attention. Fragmented monitoring, repeated
              incidents and communication gaps can make
              fault awareness and technician coordination
              more difficult.
            </p>

          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-7">

            <p className="text-xs uppercase tracking-widest text-[#d4ff00]">
              The Approach
            </p>

            <h2 className="mt-4 text-3xl font-bold">
              Connected Intelligence
            </h2>

            <p className="mt-5 text-sm leading-7 text-white/60">
              Warehouse Pet brings observed incidents,
              notifications, historical information and
              technician collaboration into a connected
              software environment while maintaining
              read-only monitoring boundaries.
            </p>

          </div>

        </section>

        {/* Public platforms */}

        <section className="mb-20">

          <p className="text-xs uppercase tracking-[0.3em] text-[#d4ff00]">
            02 / Connected Platforms
          </p>

          <h2 className="mb-8 mt-4 text-3xl font-bold uppercase md:text-5xl">
            The Ecosystem.
          </h2>

          <div className="grid gap-6 lg:grid-cols-2">

            {platforms.map((platform) => (
              <article
                key={platform.id}
                className="flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#0d0d0d]"
              >

                <div className="aspect-video overflow-hidden bg-[#101823]">

                  <SafeImage
                    src={platform.image}
                    alt={`${platform.title} public landing page`}
                  />

                </div>

                <div className="flex flex-1 flex-col p-7">

                  <p className="text-xs uppercase tracking-widest text-white/40">
                    Platform / {platform.id}
                  </p>

                  <h3 className="mt-4 text-3xl font-bold">
                    {platform.title}
                  </h3>

                  <p className="mt-2 text-sm text-white/45">
                    {platform.subtitle}
                  </p>

                  <p className="mt-5 text-sm leading-7 text-white/65">
                    {platform.description}
                  </p>

                  <div className="my-6">
                    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs text-white/60">
                      {platform.access}
                    </span>
                  </div>

                  <a
                    href={platform.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto flex items-center justify-between rounded-xl bg-[#d4ff00] px-5 py-4 text-sm font-semibold text-black transition hover:bg-white"
                  >
                    {platform.button}
                    <span aria-hidden="true">↗</span>
                  </a>

                </div>

              </article>
            ))}

          </div>

        </section>

        {/* Engineering capabilities */}

        <section className="mb-20">

          <p className="text-xs uppercase tracking-[0.3em] text-[#d4ff00]">
            03 / Engineering Capabilities
          </p>

          <h2 className="mb-8 mt-4 text-3xl font-bold uppercase md:text-5xl">
            Built for Operations.
          </h2>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">

            {capabilities.map((feature) => (
              <article
                key={feature.id}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-[#d4ff00]/40"
              >

                <p className="text-xs tracking-widest text-[#d4ff00]">
                  MODULE / {feature.id}
                </p>

                <h3 className="mt-5 text-xl font-semibold">
                  {feature.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-white/55">
                  {feature.description}
                </p>

              </article>
            ))}

          </div>

        </section>

        {/* Architecture */}

        <section className="mb-20">

          <p className="text-xs uppercase tracking-[0.3em] text-[#d4ff00]">
            04 / Conceptual Architecture
          </p>

          <h2 className="mb-8 mt-4 text-3xl font-bold uppercase md:text-5xl">
            System Layers.
          </h2>

          <div className="grid gap-4 lg:grid-cols-4">

            {architecture.map((layer, index) => (
              <div
                key={layer.title}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
              >

                <p className="text-3xl font-bold text-white/25">
                  0{index + 1}
                </p>

                <h3 className="mt-5 text-lg font-semibold">
                  {layer.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-white/55">
                  {layer.description}
                </p>

              </div>
            ))}

          </div>

          <p className="mt-5 text-xs leading-6 text-white/40">
            Simplified conceptual representation.
            Internal infrastructure and deployment
            details are intentionally excluded.
          </p>

        </section>

        {/* Development history */}

        <section className="mb-20">

          <p className="text-xs uppercase tracking-[0.3em] text-[#d4ff00]">
            05 / Development History
          </p>

          <h2 className="mb-8 mt-4 text-3xl font-bold uppercase md:text-5xl">
            Continuous Evolution.
          </h2>

          <div className="space-y-4">

            {[
              {
                version: "v4.8.0",
                title: "Private Online Updates",
                description:
                  "Introduction of private online software distribution.",
              },
              {
                version: "v6.2.3",
                title: "Connected Platform Improvements",
                description:
                  "Unified account authentication, secure desktop credentials, collector reliability improvements and advanced robot fault detection.",
              },
            ].map((release) => (
              <article
                key={release.version}
                className="rounded-2xl border border-white/10 bg-white/5 p-6"
              >

                <p className="text-sm font-semibold text-[#d4ff00]">
                  {release.version}
                </p>

                <h3 className="mt-3 text-xl font-semibold">
                  {release.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-white/60">
                  {release.description}
                </p>

              </article>
            ))}

          </div>

        </section>

        {/* Security and privacy */}

        <section className="mb-20 rounded-3xl border border-white/10 bg-white/[0.03] p-8 md:p-12">

          <p className="text-xs uppercase tracking-[0.3em] text-[#d4ff00]">
            06 / Security & Privacy
          </p>

          <h2 className="mt-4 text-3xl font-bold uppercase md:text-5xl">
            Protected by Design.
          </h2>

          <p className="mt-6 max-w-3xl text-sm leading-8 text-white/65 md:text-base">
            Warehouse Pet is designed as a read-only
            monitoring companion, not a robot control
            system. Official warehouse systems remain
            the authoritative source of operational
            information.
          </p>

          <p className="mt-5 max-w-3xl text-sm leading-8 text-white/65 md:text-base">
            Internal application interfaces, live
            operational records, employee information,
            network configuration and access credentials
            are intentionally excluded from this public
            engineering showcase.
          </p>

          <p className="mt-5 max-w-3xl text-sm leading-8 text-white/65 md:text-base">
            Access to operational services and software
            downloads is restricted to authorized users.
          </p>

        </section>

        {/* Footer */}

        <section className="border-t border-white/10 pt-10">

          <p className="text-xs uppercase tracking-[0.3em] text-white/40">
            Independent Engineering Project
          </p>

          <h2 className="mt-4 text-3xl font-bold">
            Designed & Developed by LKNZMZD.
          </h2>

          <Link
            to="/projects"
            className="mt-8 inline-flex rounded-full border border-white/20 px-6 py-3 text-sm transition hover:bg-white hover:text-black"
          >
            ← Back to Projects
          </Link>

        </section>

      </div>
    </main>
  );
};

export default WarehousePet;