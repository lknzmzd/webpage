import { useState } from "react";
import { Link } from "react-router-dom";
import ProjectStatus from "./ProjectStatus";

const ProjectCard = ({ project }) => {
  const [imageError, setImageError] = useState(false);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#0d0d0d] transition-all duration-300 hover:-translate-y-1 hover:border-white/30">

      {/* Project image */}
      <div className="relative aspect-video overflow-hidden bg-[#151515]">

        {project.image && !imageError ? (
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            onError={() => setImageError(true)}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#1a1a1a] to-black">

            <div className="absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  "linear-gradient(#444 1px, transparent 1px), linear-gradient(90deg, #444 1px, transparent 1px)",
                backgroundSize: "30px 30px",
              }}
            />

            <span className="relative text-5xl font-black uppercase tracking-widest text-white/20">
              {project.title.slice(0, 2)}
            </span>

            <span className="relative mt-3 text-[10px] uppercase tracking-[0.3em] text-white/40">
              LKNZMZD LAB
            </span>

          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

        {project.featured && (
          <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-black/70 px-3 py-1.5 text-[10px] uppercase tracking-widest text-white backdrop-blur-md">
            Featured
          </span>
        )}

      </div>

      {/* Project information */}
      <div className="flex flex-1 flex-col p-6">

        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">

          <span className="text-[10px] uppercase tracking-[0.2em] text-white/40">
            {project.category}
          </span>

          <ProjectStatus status={project.status} />

        </div>

        <h2 className="text-2xl font-bold text-white">
          {project.title}
        </h2>

        <p className="mt-2 text-sm text-white/45">
          {project.subtitle}
        </p>

        <p className="mt-4 text-sm leading-7 text-white/65">
          {project.description}
        </p>

        {/* Technology tags */}
        <div className="mb-6 mt-5 flex flex-wrap gap-2">

          {project.tags?.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-white/60"
            >
              {tag}
            </span>
          ))}

        </div>

        {/* Project link */}
        <div className="mt-auto border-t border-white/10 pt-5">

          {project.link ? (
            <Link
              to={project.link}
              className="flex items-center justify-between text-sm font-medium text-[#dfff00] transition hover:text-white"
            >
              View Project
              <span aria-hidden="true">↗</span>
            </Link>
          ) : (
            <span className="flex items-center justify-between text-sm text-white/35">
              Documentation Coming Soon
              <span aria-hidden="true">—</span>
            </span>
          )}

        </div>

      </div>

    </article>
  );
};

export default ProjectCard;