import NavBar from "../components/Navbar";

const channels = [
  {
    id: "CL-01",
    title: "DIRECT COMMUNICATION",
    type: "PRIMARY",
    use: "Collaboration / system development / serious inquiries",
    response: "Within 24–48h",
    href: "mailto:ilkinazimzade@lknzmzd.com",
    label: "ilkinazimzade@lknzmzd.com",
    external: false,
    featured: true,
  },
  {
    id: "CL-02",
    title: "VISUAL OUTPUT",
    type: "PUBLIC STREAM",
    use: "Project updates / experiments / engineering content",
    href: "https://www.instagram.com/lknzmzdx/",
    label: "@lknzmzdx",
    external: true,
  },
  {
    id: "CL-03",
    title: "SYSTEM BROADCAST",
    type: "LONG-FORM OUTPUT",
    use: "Robotics builds / development logs / system walkthroughs",
    href: "https://www.youtube.com/@lknzmzd",
    label: "youtube.com/@lknzmzd",
    external: true,
  },
  {
    id: "CL-04",
    title: "COMMUNITY INTERFACE",
    type: "INTERACTIVE",
    use: "Updates / discussions / direct access to system hub",
    href: "https://t.me/lknzmzdhub",
    label: "t.me/lknzmzdhub",
    external: true,
  },
];

const ContactPage = () => {
  return (
    <main className="min-h-screen bg-black px-6 py-24 text-white md:px-10">
      <NavBar />

      <section className="mx-auto max-w-6xl">
        <p className="mb-3 text-sm uppercase tracking-[0.24em] text-white/40">
          LKNZMZD / System Interface
        </p>

        <h1 className="text-4xl font-bold tracking-tight md:text-6xl">
          COMMUNICATION LAYER
        </h1>

        <p className="mt-6 max-w-3xl text-base leading-7 text-white/68 md:text-lg">
          Entry points for collaboration, system inquiries, and direct
          communication within the LKNZMZD environment.
        </p>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 md:p-7">
            <p className="text-xs uppercase tracking-[0.22em] text-white/35">
              Communication Intent
            </p>

            <div className="mt-5 space-y-4 text-sm leading-6 text-white/70 md:text-[15px]">
              <p>
                Select the appropriate channel based on communication context.
              </p>

              <div className="space-y-2 text-white/62">
                <p>
                  <span className="text-white/90">System development</span> → Email
                </p>
                <p>
                  <span className="text-white/90">Project visibility</span> → Instagram / YouTube
                </p>
                <p>
                  <span className="text-white/90">Community interaction</span> → Telegram
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 md:p-7">
            <p className="text-xs uppercase tracking-[0.22em] text-white/35">
              System Status
            </p>

            <div className="mt-5 space-y-3 text-sm leading-6 text-white/70 md:text-[15px]">
              <p>
                <span className="text-white/90">COMMUNICATION STATUS:</span> ACTIVE
              </p>
              <p>
                <span className="text-white/90">RESPONSE MODE:</span> ASYNCHRONOUS
              </p>
              <p>
                <span className="text-white/90">ACCESS TYPE:</span> MULTI-CHANNEL
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 h-px w-full bg-white/10" />

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {channels.map((channel) => (
            <div
              key={channel.id}
              className={[
                "rounded-2xl border p-6 transition duration-300",
                channel.featured
                  ? "border-white/18 bg-white/[0.07] hover:border-white/30 hover:bg-white/[0.09] hover:shadow-[0_0_30px_rgba(255,255,255,0.05)]"
                  : "border-white/10 bg-white/[0.05] hover:border-white/20 hover:bg-white/[0.07] hover:shadow-[0_0_24px_rgba(255,255,255,0.03)]",
              ].join(" ")}
            >
              <p className="text-xs uppercase tracking-[0.2em] text-white/35">
                CHANNEL ID: {channel.id}
              </p>

              <h2 className="mt-3 text-2xl font-semibold tracking-tight">
                {channel.title}
              </h2>

              <div className="mt-6 space-y-4 text-sm leading-6">
                <p className="text-white/52">
                  <span className="text-white/72">TYPE:</span> {channel.type}
                </p>

                <p className="text-white/74">
                  <span className="text-white/90">USE:</span> {channel.use}
                </p>

                {channel.response && (
                  <p className="text-white/58">
                    <span className="text-white/78">RESPONSE:</span> {channel.response}
                  </p>
                )}
              </div>

              <a
                href={channel.href}
                target={channel.external ? "_blank" : undefined}
                rel={channel.external ? "noopener noreferrer" : undefined}
                className="group mt-8 inline-block text-white/82 transition hover:text-white"
              >
                <span className="border-b border-white/20 pb-1 transition duration-300 group-hover:border-white/60">
                  {channel.label}
                </span>
              </a>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
};

export default ContactPage;