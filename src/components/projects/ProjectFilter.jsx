import { projectCategories } from "../../data/projects";

const ProjectFilter = ({
  activeCategory,
  setActiveCategory,
  searchQuery,
  setSearchQuery,
}) => {
  return (
    <section className="mb-10 space-y-6">

      {/* Search bar */}
      <div className="relative max-w-xl">

        <svg
          className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-white/40"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="1.5"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m16 16 5 5" />
        </svg>

        <input
          type="search"
          aria-label="Search projects"
          value={searchQuery}
          onChange={(event) => setSearchQuery(event.target.value)}
          placeholder="Search projects, technologies..."
          className="w-full rounded-2xl border border-white/10 bg-white/5 py-4 pl-12 pr-5 text-sm text-white outline-none transition placeholder:text-white/35 focus:border-[#dfff00]/50"
        />

      </div>

      {/* Category filters */}
      <div className="flex flex-wrap gap-2">

        {projectCategories.map((category) => (
          <button
            key={category}
            type="button"
            aria-pressed={activeCategory === category}
            onClick={() => setActiveCategory(category)}
            className={`rounded-full border px-4 py-2.5 text-xs font-medium transition-all duration-300 ${
              activeCategory === category
                ? "border-[#dfff00] bg-[#dfff00] text-black"
                : "border-white/10 bg-white/5 text-white/60 hover:border-white/30 hover:text-white"
            }`}
          >
            {category}
          </button>
        ))}

      </div>

    </section>
  );
};

export default ProjectFilter;