import { useMemo, useState } from "react";
import NavBar from "../components/Navbar";
import ProjectCard from "../components/projects/ProjectCard";
import ProjectFilter from "../components/projects/ProjectFilter";
import { projects } from "../data/projects";

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return projects
      .filter((project) => {
        const matchesCategory =
          activeCategory === "All" ||
          project.category === activeCategory;

        const searchableText = [
          project.title,
          project.subtitle,
          project.description,
          project.category,
          project.status,
          ...(project.tags || []),
        ]
          .join(" ")
          .toLowerCase();

        const matchesSearch = searchableText.includes(query);

        return matchesCategory && matchesSearch;
      })
      .sort(
        (a, b) => Number(b.featured) - Number(a.featured)
      );
  }, [activeCategory, searchQuery]);

  const featuredCount = projects.filter(
    (project) => project.featured
  ).length;

  const categoryCount = new Set(
    projects.map((project) => project.category)
  ).size;

  return (
    <main className="min-h-screen bg-black text-white">

      <NavBar />

      <div className="mx-auto max-w-[1440px] px-6 pb-24 pt-32 md:px-12 md:pt-40">

        {/* Page header */}
        <section className="relative mb-16">

          <p className="mb-5 text-xs uppercase tracking-[0.35em] text-[#dfff00]">
            LKNZMZD / Engineering Portfolio
          </p>

          <h1 className="text-5xl font-black uppercase leading-[0.95] tracking-tight md:text-7xl lg:text-8xl">
            Building
            <br />
            Intelligent
            <br />
            <span className="text-white/30">
              Systems.
            </span>
          </h1>

          <p className="mt-8 max-w-2xl text-base leading-8 text-white/60 md:text-lg">
            An evolving collection of engineering projects,
            industrial automation platforms, robotics systems,
            artificial intelligence and experimental software.
            Designed, developed and documented under LKNZMZD.
          </p>

        </section>

        {/* Portfolio statistics */}
        <section className="mb-16 grid grid-cols-3 gap-3 md:gap-6">

          {[
            {
              value: projects.length,
              label: "Projects",
            },
            {
              value: featuredCount,
              label: "Featured",
            },
            {
              value: categoryCount,
              label: "Categories",
            },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 md:p-7"
            >
              <p className="text-3xl font-bold text-white md:text-5xl">
                {String(stat.value).padStart(2, "0")}
              </p>

              <p className="mt-3 text-[10px] uppercase tracking-widest text-white/40 md:text-xs">
                {stat.label}
              </p>
            </div>
          ))}

        </section>

        {/* Portfolio filters */}
        <ProjectFilter
          activeCategory={activeCategory}
          setActiveCategory={setActiveCategory}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
        />

        {/* Results header */}
        <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-4">

          <h2 className="text-sm uppercase tracking-widest text-white/70">
            {activeCategory === "All"
              ? "All Projects"
              : activeCategory}
          </h2>

          <span className="text-xs text-white/40">
            {filteredProjects.length} projects
          </span>

        </div>

        {/* Project grid */}
        {filteredProjects.length > 0 ? (

          <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
              />
            ))}

          </section>

        ) : (

          <section className="rounded-3xl border border-white/10 bg-white/5 px-6 py-20 text-center">

            <h2 className="text-2xl font-bold">
              No projects found
            </h2>

            <p className="mt-3 text-sm text-white/50">
              Try a different keyword or category.
            </p>

            <button
              type="button"
              onClick={() => {
                setActiveCategory("All");
                setSearchQuery("");
              }}
              className="mt-6 rounded-full bg-[#dfff00] px-6 py-3 text-sm font-medium text-black"
            >
              Reset Filters
            </button>

          </section>

        )}

        {/* Bottom section */}
        <section className="mt-24 border-t border-white/10 pt-12">

          <p className="text-xs uppercase tracking-[0.3em] text-[#dfff00]">
            Continuous Development
          </p>

          <h2 className="mt-4 text-3xl font-bold uppercase md:text-5xl">
            Never Finished.
            <br />
            Always Evolving.
          </h2>

          <p className="mt-6 max-w-2xl text-sm leading-7 text-white/50">
            LKNZMZD is an independent engineering ecosystem.
            Projects evolve through experimentation, testing,
            research and continuous improvement.
          </p>

          <p className="mt-12 text-xs tracking-widest text-white/30">
            DESIGNED & DEVELOPED BY LKNZMZD
          </p>

        </section>

      </div>

    </main>
  );
};

export default Projects;