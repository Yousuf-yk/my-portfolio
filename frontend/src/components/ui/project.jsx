import React, { useState } from 'react';
import { projects } from '../../data/project';
import ProjectCard from './projectcard';
import { Link } from 'react-router-dom';
import GlowButton from '../layout/button';

function Projects() {
  const [showAll, setShowAll] = useState(false);
  const visibleProjects = showAll ? projects : projects.slice(0, 2);

  return (
    <section
      id="project"
      className="relative overflow-hidden bg-[var(--bg-main)] px-6 py-5 text-[var(--text-main)] sm:px-12 sm:py-8 lg:px-20"
    >
      {/* Subtle, elegant background gradient replacing the vibrant emerald */}
      <div className="pointer-events-none absolute inset-0 -z-10 flex justify-center">
        <div className="absolute top-0 h-[600px] w-[600px] -translate-y-1/4 rounded-full bg-neutral-400/[0.03] blur-3xl" />
      </div>

      <div className="mx-auto max-w-5xl">
        {/* Editorial Header Section */}
        <div className="mb-5 flex flex-col  text-left md:mb-10">
          <div className="mb-5">
          <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#B86F53]">
            Expertise
          </p>

          <h2 className="text-2xl font-bold tracking-tight text-[var(--text-main)] sm:text-3xl">
            PROJECTS
          </h2>

          <p className="mt-1 text-xs text-[var(--text-secondary)] sm:text-sm">
            I build full-stack applications.
          </p>
        </div>
        </div>

        {/* Project Grid */}
        {/* Project List */}
        <div className="flex flex-col gap-8">
          {visibleProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
            />
          ))}
        </div>

        {/* Action Button - Kept exactly as requested */}
        {projects.length > 2 && (
          <div className="mt-10 flex justify-center">
            <Link to="/projects">
              <GlowButton >
                View All Projects
              </GlowButton>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}

export default Projects;