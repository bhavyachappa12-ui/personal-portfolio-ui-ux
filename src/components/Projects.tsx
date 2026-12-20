import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FolderGit2 } from 'lucide-react';
import { projects, Project } from '../data/projects';
import { ProjectCard } from './ProjectCard';
import { ProjectDetails } from './ProjectDetails';
import type { PortfolioNavigateDetail } from './three/HeroWorkspace3D';

type ProjectFilter = 'All' | 'Mobile App' | 'Web Platform' | 'Email Design';

const FILTER_OPTIONS: ProjectFilter[] = ['All', 'Mobile App', 'Web Platform', 'Email Design'];

const PROJECT_FILTER_MAP: Record<string, Exclude<ProjectFilter, 'All'>> = {
  nyx: 'Mobile App',
  'finance-app': 'Mobile App',
  'raitu-vedika': 'Web Platform',
  'email-template': 'Email Design',
};

export const Projects: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    const handleNavigate = (e: Event) => {
      const detail = (e as CustomEvent<PortfolioNavigateDetail>).detail;
      if (detail?.sectionId === 'projects' && detail.projectId) {
        const match = projects.find((p) => p.id === detail.projectId);
        if (match) {
          setActiveFilter('All');
          window.setTimeout(() => {
            setSelectedProject(match);
          }, 420);
        }
      }
    };
    window.addEventListener('portfolio:navigate', handleNavigate);
    return () => window.removeEventListener('portfolio:navigate', handleNavigate);
  }, []);

  const filterCounts = useMemo(() => {
    const counts: Record<ProjectFilter, number> = {
      All: projects.length,
      'Mobile App': 0,
      'Web Platform': 0,
      'Email Design': 0,
    };
    for (const proj of projects) {
      const cat = PROJECT_FILTER_MAP[proj.id];
      if (cat) counts[cat] += 1;
    }
    return counts;
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return projects;
    return projects.filter((p) => PROJECT_FILTER_MAP[p.id] === activeFilter);
  }, [activeFilter]);

  const selectedIndex = selectedProject
    ? projects.findIndex((p) => p.id === selectedProject.id)
    : -1;

  const prevProject =
    selectedIndex !== -1
      ? projects[(selectedIndex - 1 + projects.length) % projects.length]
      : null;

  const nextProject =
    selectedIndex !== -1
      ? projects[(selectedIndex + 1) % projects.length]
      : null;

  return (
    <section id="projects" className="py-20 bg-[#FAFAF8] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E5E5E5] text-xs font-mono text-[#7C3AED] mb-3">
              <FolderGit2 className="w-3.5 h-3.5" />
              <span>06. FEATURED CASE STUDIES</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#171717] tracking-tight">
              Selected UI/UX Projects
            </h2>
          </div>
          <p className="text-[#666666] text-sm max-w-md">
            Explore detailed design case studies from wireframes and user flows to interactive Figma prototypes.
          </p>
        </div>

        {/* Category Quick Filters */}
        <div className="mb-10 flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter projects by category">
          {FILTER_OPTIONS.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(filter)}
                className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors duration-200 border ${
                  isActive
                    ? 'text-white border-transparent'
                    : 'bg-white text-[#666666] border-[#E5E5E5] hover:border-[#7C3AED]/50 hover:text-[#171717]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeProjectFilter"
                    className="absolute inset-0 rounded-full bg-[#171717] dark:bg-[#7C3AED] -z-0 shadow-xs"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-1.5">
                  <span>{filter}</span>
                  <span
                    className={`text-[11px] font-mono ${
                      isActive ? 'text-white/75' : 'text-[#666666]/80'
                    }`}
                  >
                    {filterCounts[filter]}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Project Case Study Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.25 }}
                className="flex"
              >
                <div className="w-full flex">
                  <ProjectCard
                    project={project}
                    index={idx}
                    onOpenCaseStudy={(proj) => setSelectedProject(proj)}
                  />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>

      {/* Case Study Detailed Modal Overlay */}
      <ProjectDetails
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onSelectProject={(proj) => setSelectedProject(proj)}
        prevProject={prevProject}
        nextProject={nextProject}
        currentIndex={selectedIndex}
        totalCount={projects.length}
      />
    </section>
  );
};
