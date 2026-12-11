import ProjectIntro from "../components/ProjectIntro";
import NavBar from "../components/Navbar";

const capabilities = [
  ["Interactive Digital Experience", "A cinematic browser-based interface combining animated typography, visual effects and interactive 3D rendering."],
  ["Centralized Digital Identity", "A unified access point connecting LKNZMZD engineering projects, portfolio resources and social platforms."],
  ["Procedural Audio", "Browser-generated mechanical sound effects and ambient audio implemented through the Web Audio API."],
  ["System Diagnostics", "Runtime information covering rendering performance, graphics capabilities and browser environment."],
  ["Performance Controls", "Configurable rendering quality, visual effects and performance settings for different devices."],
  ["Division Doctrine", "A dedicated presentation of the engineering philosophy, principles and development direction behind LKNZMZD."],
];

const technologies = ["JavaScript", "HTML5", "CSS3", "Three.js", "WebGL", "Web Audio API", "Service Workers"];

const DigitalHub = () => (
  <main className="min-h-screen bg-black text-white">
    <NavBar />
    <ProjectIntro
      category="Digital Infrastructure"
      title="Digital Hub"
      subtitle="Interactive Digital Identity & Ecosystem"
      description="An independent digital experience connecting the LKNZMZD engineering identity, experimental web technologies, portfolio resources and creative platforms through a unified interactive interface."
      image="/img/projects/digital-hub.png"
      status="Active Development"
      imagePosition="center"
    />
    <div className="mx-auto max-w-6xl px-6 pb-16 pt-8 md:px-12">
      <p className="text-center text-xs text-white/40">
        Original conceptual artwork — LKNZMZD Digital Hub.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <a href="https://lknzmzd.xyz/" target="_blank" rel="noopener noreferrer" className="rounded-xl bg-[#d4ff00] px-6 py-4 text-sm font-bold text-black transition hover:bg-white">
          Launch Digital Hub ↗
        </a>
        <a href="https://lknzmzd.xyz/division.html" target="_blank" rel="noopener noreferrer" className="rounded-xl border border-white/20 px-6 py-4 text-sm transition hover:border-[#d4ff00]">
          Division Doctrine ↗
        </a>
      </div>
      {/* PROJECT INFORMATION */}
      <section className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
        {[
          ["Project Type", "Web Platform"],
          ["Category", "Web Development"],
          ["Status", "Active Development"],
          ["Archive Snapshot", "February 2026"],
        ].map(([label, value]) => (
          <div key={label} className="rounded-xl border border-white/10 bg-white/[0.04] p-5">
            <p className="text-xs uppercase tracking-widest text-white/40">{label}</p>
            <p className="mt-3 font-semibold">{value}</p>
          </div>
        ))}
      </section>
      {/* OVERVIEW */}
      <section className="mt-20">
        <p className="text-xs uppercase tracking-[0.3em] text-[#d4ff00]">01 / Project Overview</p>
        <h2 className="mt-4 text-4xl font-bold">Beyond a links page.</h2>
        <p className="mt-6 max-w-4xl leading-relaxed text-white/60">
          The Digital Hub explores how an engineering identity can be expressed through interactive web technology.
          Rather than relying on a conventional static landing page, the project combines motion, sound, graphics
          and runtime diagnostics within a single digital environment.
        </p>
      </section>
      {/* CAPABILITIES */}
      <section className="mt-20">
        <p className="text-xs uppercase tracking-[0.3em] text-[#d4ff00]">02 / Core Capabilities</p>
        <h2 className="mt-4 text-4xl font-bold">System capabilities.</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {capabilities.map(([title, description], index) => (
            <div key={title} className="rounded-2xl border border-white/10 bg-white/[0.04] p-7">
              <p className="text-xs text-[#d4ff00]">/ 0{index + 1}</p>
              <h3 className="mt-4 text-xl font-bold">{title}</h3>
              <p className="mt-3 leading-relaxed text-white/60">{description}</p>
            </div>
          ))}
        </div>
      </section>
      {/* TECHNOLOGIES */}
      <section className="mt-20">
        <p className="text-xs uppercase tracking-[0.3em] text-[#d4ff00]">03 / Technical Foundation</p>
        <h2 className="mt-4 text-4xl font-bold">Technology stack.</h2>
        <div className="mt-8 flex flex-wrap gap-3">
          {technologies.map((technology) => (
            <span key={technology} className="rounded-full border border-white/10 bg-white/[0.05] px-5 py-3 text-sm text-white/70">{technology}</span>
          ))}
        </div>
      </section>
      {/* CONNECTED PLATFORM */}
      <section className="mt-20 rounded-2xl border border-white/10 bg-white/[0.04] p-8 md:p-12">
        <p className="text-xs uppercase tracking-[0.3em] text-[#d4ff00]">04 / Connected Platform</p>
        <h2 className="mt-5 break-words text-4xl font-black md:text-5xl">
          LKNZMZD.XYZ<span className="text-[#d4ff00]">.</span>
        </h2>
        <p className="mt-5 max-w-2xl leading-relaxed text-white/60">
          Explore the interactive digital environment, engineering identity and connected LKNZMZD platforms.
        </p>
        <a href="https://lknzmzd.xyz/" target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex rounded-xl bg-[#d4ff00] px-6 py-4 text-sm font-bold text-black transition hover:bg-white">
          Visit Digital Hub ↗
        </a>
      </section>
      <footer className="mt-20 border-t border-white/10 pt-8 text-xs text-white/40">
        LKNZMZD — Independent Engineering & Digital Systems
      </footer>
    </div>
  </main>
);

export default DigitalHub;
