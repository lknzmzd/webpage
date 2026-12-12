
const platforms = [
  {
    domain: "LKNZMZD.COM",
    title: "Engineering Platform",
    description:
      "Robotics, artificial intelligence, automation and engineering projects.",
    href: "https://www.lknzmzd.com/",
  },
  {
    domain: "LKNZMZD.NET",
    title: "Professional Portfolio",
    description:
      "Ilkin Azimzade — professional experience, qualifications and technical expertise.",
    href: "https://lknzmzd.net/",
  },
  {
    domain: "LKNZMZD.XYZ",
    title: "Digital Hub",
    description:
      "Interactive web technologies, experimental systems and connected infrastructure.",
    href: "https://lknzmzd.xyz/",
  },
];

const EcosystemLinks = () => {
  return (
    <section
      aria-labelledby="ecosystem-heading"
      className="mt-20 border-t border-white/10 pt-12"
    >
      <p className="text-xs uppercase tracking-[0.3em] text-[#d4ff00]">
        LKNZMZD / Connected Platforms
      </p>

      <h2
        id="ecosystem-heading"
        className="mt-4 text-3xl font-bold md:text-4xl"
      >
        One identity. Multiple platforms.
      </h2>

      <p className="mt-5 max-w-3xl leading-relaxed text-white/60">
        Explore the connected engineering, professional and
        experimental platforms within the LKNZMZD ecosystem.
      </p>

      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {platforms.map((platform) => (
          <a
            key={platform.domain}
            href={platform.href}
            className="group flex flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#d4ff00]/40"
          >
            <p className="text-xs font-medium uppercase tracking-widest text-[#d4ff00]">
              {platform.domain}
            </p>

            <h3 className="mt-4 text-xl font-bold">
              {platform.title}
            </h3>

            <p className="mt-3 flex-1 text-sm leading-relaxed text-white/60">
              {platform.description}
            </p>

            <span className="mt-6 text-sm font-medium text-white/70 transition group-hover:text-[#d4ff00]">
              Explore Platform ↗
            </span>
          </a>
        ))}
      </div>
    </section>
  );
};

export default EcosystemLinks;
