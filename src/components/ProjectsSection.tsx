import React, { useMemo, useState } from 'react';
import { ArrowUpRight, ExternalLink, Github, Pencil, Plus } from 'lucide-react';
import type { ProjectItem } from '../types/portfolio';
import { ResilientImage } from './ResilientImage';

interface ProjectsSectionProps {
  projects: ProjectItem[];
  editMode: boolean;
  onSelectProject: (project: ProjectItem) => void;
  onEditProject: (project: ProjectItem) => void;
  onAddProject: () => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  projects,
  editMode,
  onSelectProject,
  onEditProject,
  onAddProject,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.category)));
    return ['All', ...unique];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return projects;
    return projects.filter((p) => p.category === selectedCategory);
  }, [projects, selectedCategory]);

  return (
    <section id="projects" className="py-20 lg:py-28 border-b border-[#301912]/12 bg-[#FAF5EE]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Heading + Add Action */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[#805A43]">
              Practical Projects &amp; Concepts
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#301912] text-balance">
              Things I’ve Explored &amp; Built
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#4A2C21]">
              Selected learning projects and architectural explorations demonstrating how I apply
              Python, data analysis, machine learning concepts, and cryptography exercises.
              Illustrative concept visuals are clearly distinguished from uploaded project
              screenshots.
            </p>
          </div>

          {editMode && (
            <button
              type="button"
              onClick={onAddProject}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold bg-[#301912] text-[#F3E9DC] rounded-lg hover:bg-[#4A2C21] transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              <span>Add Project</span>
            </button>
          )}
        </div>

        {/* Interactive Category Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#E8DAC8] rounded-xl mb-10 w-fit max-w-full"
        >
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#301912] text-[#F3E9DC]'
                    : 'text-[#4A2C21] hover:text-[#301912]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Project Grid */}
        {filteredProjects.length === 0 ? (
          <div className="rounded-2xl border border-[#301912]/12 bg-[#F3E9DC] p-10 text-center">
            <p className="text-sm text-[#4A2C21]">No projects found in this category.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 lg:gap-8">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="group flex flex-col rounded-2xl overflow-hidden bg-[#F3E9DC] border border-[#301912]/12 transition-transform duration-200 hover:-translate-y-0.5"
              >
                {/* Project Visual Cover */}
                <div
                  onClick={() => onSelectProject(project)}
                  className="relative aspect-[4/3] overflow-hidden bg-[#301912] border-b border-[#301912]/10 cursor-pointer"
                >
                  <ResilientImage
                    src={project.image}
                    alt={`${project.title} visual cover`}
                    fallbackLabel={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                  {/* Scrim with honest visual classification */}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#301912]/85 via-[#301912]/30 to-transparent px-4 py-3 flex items-center justify-between gap-2">
                    <span className="text-[11px] font-medium text-[#F3E9DC]/90">
                      {project.visualType === 'screenshot'
                        ? 'Actual Project Screenshot'
                        : 'Illustrative Concept Visual'}
                    </span>
                    <span className="text-[11px] text-[#B58B6A]">Click to inspect</span>
                  </div>

                  {editMode && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onEditProject(project);
                      }}
                      aria-label={`Edit ${project.title}`}
                      className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#301912]/90 text-[#F3E9DC] text-xs font-medium hover:bg-[#301912] transition-colors"
                    >
                      <Pencil className="w-3 h-3" aria-hidden="true" />
                      <span>Edit</span>
                    </button>
                  )}
                </div>

                {/* Card Body */}
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Unboxed Metadata Line */}
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#805A43]">
                      <span className="font-medium text-[#4A2C21]">{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.status}</span>
                    </div>

                    <h3 className="mt-2.5 font-display text-2xl font-semibold text-[#301912]">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#4A2C21]">
                      {project.description}
                    </p>

                    <div className="mt-4 pt-4 border-t border-[#301912]/10">
                      <p className="text-xs font-semibold text-[#301912]">My Contribution</p>
                      <p className="mt-1 text-xs leading-relaxed text-[#4A2C21]/90">
                        {project.contribution}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-[#301912]/10">
                      <p className="text-xs text-[#805A43]">
                        <span className="font-semibold text-[#301912]">Tools: </span>
                        {project.technologies.join(' · ')}
                      </p>
                    </div>
                  </div>

                  {/* Card Footer Actions */}
                  <div className="mt-6 pt-4 border-t border-[#301912]/12 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-[#301912] text-[#F3E9DC] rounded-lg hover:bg-[#4A2C21] transition-colors whitespace-nowrap shrink-0 min-h-[38px]"
                    >
                      <span>View Project</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>

                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4A2C21] hover:text-[#301912] whitespace-nowrap shrink-0"
                      >
                        <Github className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>GitHub Repo</span>
                        <ExternalLink className="w-3 h-3" aria-hidden="true" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onEditProject(project)}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#805A43] hover:text-[#301912] whitespace-nowrap shrink-0"
                        title="Add your GitHub repository URL or upload screenshot"
                      >
                        <Github className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Add GitHub / Screenshot</span>
                      </button>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
