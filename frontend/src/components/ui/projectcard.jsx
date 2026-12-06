
import React from "react";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const ProjectCard = ({ project }) => {
  return (
    <article className="grid grid-cols-1 gap-5 border border-dashed border-[var(--text-secondary)]/40 p-4 transition-colors duration-300 hover:border-[var(--text-secondary)] sm:p-5 lg:grid-cols-2 lg:items-center lg:gap-8">

      {/* Project Image */}
      <div className="overflow-hidden">
        <img
          src={project.image}
          alt={`${project.name} preview`}
          loading="lazy"
          className="aspect-[16/9] w-full object-cover object-top transition-transform duration-500 hover:scale-[1.02]"
        />
      </div>

      {/* Project Information */}
      <div className="flex min-w-0 flex-col">

        {/* Title and Links */}
        <div className="flex flex-wrap items-center justify-between gap-3">

          <h3 className="text-xl font-bold tracking-tight text-[var(--text-main)] sm:text-2xl">
            {project.name}
          </h3>

          <div className="flex items-center gap-2">

            {project.live && project.live !== "#" && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[var(--text-secondary)]/40 px-2.5 py-1.5 text-xs font-semibold transition-colors hover:border-[var(--text-main)] hover:bg-[var(--text-main)] hover:text-[var(--bg-main)] sm:text-sm"
              >
                <FaExternalLinkAlt />
                Live
              </a>
            )}

            {project.github && project.github !== "#" && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[var(--text-secondary)]/40 px-2.5 py-1.5 text-xs font-semibold transition-colors hover:border-[var(--text-main)] hover:bg-[var(--text-main)] hover:text-[var(--bg-main)] sm:text-sm"
              >
                <FaGithub className="text-base" />
                GitHub
              </a>
            )}

          </div>
        </div>

        {/* Description */}
        <p className="mt-3 text-sm leading-6 text-[var(--text-secondary)] sm:text-base sm:leading-7">
          {project.description}
        </p>

        {/* Technologies */}
        <div className="mt-4">

          <h4 className="mb-2 text-sm font-bold text-[var(--text-main)] sm:text-base">
            Technologies Used:
          </h4>

          <div className="flex flex-wrap gap-2">

            {project.techStack?.map((tech) => (
              <span
                key={tech.name}
                className="border border-[var(--text-secondary)]/40 bg-[var(--bg-card)] px-2.5 py-1 text-xs font-medium text-[var(--text-main)] sm:text-sm"
              >
                {tech.name}
              </span>
            ))}

          </div>
        </div>

      </div>
    </article>
  );
};

export default ProjectCard;
