import { Link } from "react-router-dom";
import NavBar from "../components/Navbar";

const tools = [
  {
    id: "TL-01",
    title: "Robot Log Parser",
    category: "Industrial Automation",
    access: "Public Access",
    image: "/img/projects/interface.png",
    url: "https://tkservice-public.lknzmzd.xyz/",
    project: "/tools/robot-log-parser",
    action: "Launch Application",
    description: "Transform raw robot incident messages into standardized operational records, structured TSV output and shift reports.",
  },
  {
    id: "TL-02",
    title: "Instagram AI Manager",
    category: "Artificial Intelligence",
    access: "Experimental",
    image: "/img/projects/instagram-ai-manager.png",
    url: "https://ai.lknzmzd.xyz/",
    project: "/projects/instagram-ai-manager",
    action: "Launch Application",
    description: "Explore AI-powered content generation, media processing and automated social media publishing.",
  },
  {
    id: "TL-03",
    title: "Warehouse Pet",
    category: "Industrial Robotics",
    access: "Authorized Access",
    image: "/img/projects/warehouse-pet/cover.png",
    url: "https://jdwarehousepet.lknzmzd.com",
    project: "/projects/warehouse-pet",
    action: "Visit Release Portal",
    description: "Desktop monitoring companion, robot fault awareness and controlled software distribution.",
  },
  {
    id: "TL-04",
    title: "JDPet Workspace",
    category: "Operational Intelligence",
    access: "Invitation Only",
    image: "/img/projects/warehouse-pet/workspace.png",
    url: "https://jdpet.lknzmzd.com",
    project: "/projects/warehouse-pet",
    action: "Open Workspace",
    description: "Central workspace for authorized technicians, incident management and team coordination.",
  },
  {
    id: "TL-05",
    title: "LKNZMZD Digital Hub",
    category: "Digital Infrastructure",
    access: "Public Access",
    image: "/img/projects/digital-hub.png",
    url: "https://lknzmzd.xyz/",
    project: "/projects/digital-hub",
    action: "Visit Digital Hub",
    description: "An interactive digital environment connecting engineering projects, creative platforms and experimental web technologies.",
  },
];

const accessStyles = {
  "Public Access": "border-green-400/20 bg-green-500/10 text-green-300",
  "Experimental": "border-purple-400/20 bg-purple-500/10 text-purple-300",
  "Authorized Access": "border-amber-400/20 bg-amber-500/10 text-amber-300",
  "Invitation Only": "border-amber-400/20 bg-amber-500/10 text-amber-300",
};

const ToolCard = ({ tool }) => (
  <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] transition duration-300 hover:border-[#d4ff00]/40">
    <div className="relative aspect-video overflow-hidden bg-[#101010]">
      <img
        src={tool.image}
        alt={`${tool.title} preview`}
        loading="lazy"
        className="h-full w-full object-cover transition duration-500 motion-safe:group-hover:scale-105"
        onError={(event) => { event.currentTarget.style.display = "none"; }}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
    </div>
    <div className="flex flex-1 flex-col p-6 md:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-[10px] uppercase tracking-[0.2em] text-white/40">
          Application / {tool.id}
        </p>
        <span className={`rounded-full border px-3 py-1 text-[10px] uppercase tracking-wider ${accessStyles[tool.access]}`}>
          {tool.access}
        </span>
      </div>
      <p className="mt-5 text-xs uppercase tracking-wider text-[#d4ff00]">{tool.category}</p>
      <h2 className="mt-3 text-2xl font-bold md:text-3xl">{tool.title}</h2>
      <p className="mb-8 mt-4 text-sm leading-7 text-white/60">{tool.description}</p>
      <div className="mt-auto flex flex-col gap-3">
        <a href={tool.url} target="_blank" rel="noopener noreferrer"
          className="flex items-center justify-between gap-4 rounded-xl bg-[#d4ff00] px-5 py-4 text-sm font-bold text-black transition hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d4ff00]">
          {tool.action}<span aria-hidden="true">↗</span>
        </a>
        <Link to={tool.project}
          className="flex items-center justify-center rounded-xl border border-white/10 px-5 py-3 text-sm text-white/60 transition hover:border-white/30 hover:text-white">
          Project Details <span className="ml-2" aria-hidden="true">→</span>
        </Link>
      </div>
    </div>
  </article>
);

const Tools = () => (
  <main className="min-h-screen bg-black text-white">
    <NavBar />
    <div className="mx-auto max-w-6xl px-6 pb-24 pt-32 md:px-12 md:pt-40">
      <header className="mb-12">
        <p className="text-xs uppercase tracking-[0.3em] text-[#d4ff00]">LKNZMZD / Application Center</p>
        <h1 className="mt-5 text-5xl font-black uppercase leading-[0.95] tracking-tight md:text-7xl">
          Engineering Tools<span className="text-[#d4ff00]">.</span>
        </h1>
        <p className="mt-6 max-w-3xl text-base leading-7 text-white/60 md:text-lg">
          Access operational software, digital platforms and experimental engineering applications.
        </p>
        <p className="mt-5 text-sm text-white/45">
          Some applications require authorization. Use only synthetic or non-confidential data in public tools.
        </p>
      </header>
      <section aria-label="Available applications" className="grid gap-6 md:grid-cols-2">
        {tools.map((tool) => <ToolCard key={tool.id} tool={tool} />)}
      </section>
      <section className="mt-20 rounded-2xl border border-white/10 bg-white/[0.04] p-8 md:p-12">
        <p className="text-xs uppercase tracking-[0.3em] text-[#d4ff00]">Engineering Portfolio</p>
        <h2 className="mt-4 text-3xl font-bold">Explore the systems behind the tools.</h2>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-white/60">
          Discover project architecture, research objectives, prototypes and ongoing engineering development.
        </p>
        <Link to="/projects" className="mt-7 inline-flex rounded-xl border border-white/20 px-6 py-3 text-sm transition hover:border-[#d4ff00] hover:text-[#d4ff00]">
          Explore All Projects →
        </Link>
      </section>
      <footer className="mt-20 border-t border-white/10 pt-8 text-xs text-white/40">
        LKNZMZD — Independent Engineering &amp; Digital Systems
      </footer>
    </div>
  </main>
);

export default Tools;
