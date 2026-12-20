import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Figma, Sparkles } from 'lucide-react';
import { Project } from '../data/projects';
import { ImageWithFallback } from './ImageWithFallback';
import { NYX_SCREENS } from './NyxWireframesShowcase';
import { FINANCE_SCREENS } from './FinanceWireframes';

interface ProjectCardProps {
  project: Project;
  onOpenCaseStudy: (project: Project) => void;
  index: number;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onOpenCaseStudy, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group bg-white border border-[#E5E5E5] rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:border-[#7C3AED]/50 transition-all duration-300 flex flex-col justify-between"
    >
      <div>
        {/* Project Image Box */}
        <div className="relative overflow-hidden aspect-16/10 bg-[#FAFAF8] border-b border-[#E5E5E5]">
          {project.id === 'nyx' ? (
            <div className="preserve-light-mockup w-full h-full bg-gradient-to-br from-[#F3EFE8] via-[#EBE5DC] to-[#DFD9CE] px-3 sm:px-4 pt-11 pb-3 grid grid-cols-4 gap-2 items-center">
              {[NYX_SCREENS[0], NYX_SCREENS[6], NYX_SCREENS[9], NYX_SCREENS[12]].map((screen, i) => (
                <div
                  key={screen.src}
                  className={`h-full rounded-lg overflow-hidden bg-[#EFECE6] border border-black/10 shadow-sm transition-transform duration-500 ${
                    i % 2 === 0 ? 'group-hover:-translate-y-1' : 'group-hover:translate-y-0.5'
                  }`}
                >
                  <img
                    src={screen.src}
                    alt={`NYX ${screen.title}`}
                    loading="lazy"
                    className="w-full h-full object-contain object-top"
                  />
                </div>
              ))}
            </div>
          ) : project.id === 'finance-app' ? (
            <div className="preserve-light-mockup w-full h-full bg-gradient-to-br from-[#EEF2FF] via-[#F8FAFC] to-[#DBEAFE] px-3 sm:px-4 pt-11 pb-3 grid grid-cols-4 gap-2 items-center">
              {[
                { src: FINANCE_SCREENS[1].lowFiSrc, alt: 'Finance Dashboard Lo-Fi', hiFi: false },
                { src: FINANCE_SCREENS[3].lowFiSrc, alt: 'Finance Confirmation Lo-Fi', hiFi: false },
                { src: FINANCE_SCREENS[1].highFiSrc, alt: 'Finance Dashboard Hi-Fi', hiFi: true },
                { src: FINANCE_SCREENS[3].highFiSrc, alt: 'Finance Confirmation Hi-Fi', hiFi: true },
              ].map((frame, i) => (
                <div
                  key={frame.src}
                  className={`h-full rounded-lg overflow-hidden bg-white shadow-sm transition-transform duration-500 ${
                    frame.hiFi
                      ? 'border border-blue-400/70'
                      : 'border border-dashed border-slate-400/80'
                  } ${i % 2 === 0 ? 'group-hover:-translate-y-1' : 'group-hover:translate-y-0.5'}`}
                >
                  <img
                    src={frame.src}
                    alt={frame.alt}
                    loading="lazy"
                    className="w-full h-full object-contain object-top"
                  />
                </div>
              ))}
            </div>
          ) : project.id === 'email-template' ? (
            <div className="preserve-light-mockup w-full h-full bg-gradient-to-br from-[#EFF6FF] via-[#F8FAFC] to-[#DBEAFE] px-4 pt-11 pb-3 flex items-center justify-center">
              <div className="h-full max-w-[72%] rounded-xl overflow-hidden bg-white border border-blue-200/90 shadow-md transition-transform duration-500 group-hover:-translate-y-1">
                <img
                  src={project.image}
                  alt="Email Template Figma newsletter wireframe"
                  loading="lazy"
                  className="w-full h-full object-contain object-top"
                />
              </div>
            </div>
          ) : (
            <ImageWithFallback
              src={project.image}
              alt={project.name}
              type={project.id as any}
              title={project.name}
              category={project.category}
              className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
            />
          )}

          {/* Status Badge */}
          {project.status && (
            <div
              className={`absolute top-3 left-3 backdrop-blur-xs px-3 py-1 rounded-full text-xs font-bold shadow-xs flex items-center gap-1.5 border ${
                project.status === 'Completed'
                  ? 'bg-emerald-50/95 text-emerald-800 border-emerald-200'
                  : project.status === 'First Design'
                  ? 'bg-blue-50/95 text-blue-700 border-blue-200'
                  : 'bg-amber-100 text-amber-900 border-amber-300'
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  project.status === 'Completed'
                    ? 'bg-emerald-500'
                    : project.status === 'First Design'
                    ? 'bg-blue-600'
                    : 'bg-amber-500'
                }`}
              />
              <span>{project.status}</span>
            </div>
          )}

          {/* Category Pill */}
          <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-xs text-[#171717] border border-[#E5E5E5] px-3 py-1 rounded-full text-[11px] font-mono font-medium shadow-xs">
            {project.category}
          </div>
        </div>

        {/* Card Body Details */}
        <div className="p-6 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold text-[#171717] group-hover:text-[#7C3AED] transition-colors">
              {project.name}
            </h3>
            <span className="text-xs font-mono text-[#666666]">{project.role}</span>
          </div>

          <p className="text-xs sm:text-sm text-[#666666] leading-relaxed line-clamp-3">
            {project.description}
          </p>

          {/* Tools Badges */}
          <div className="pt-2 flex flex-wrap gap-1.5">
            {project.tools.map((tool) => (
              <span
                key={tool}
                className="px-2.5 py-1 rounded-md bg-[#FAFAF8] border border-[#E5E5E5] text-[11px] font-mono text-[#666666]"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Card Action Footer */}
      <div className="p-6 pt-0 flex items-center gap-2.5">
        <button
          type="button"
          onClick={() => onOpenCaseStudy(project)}
          className="flex-1 py-3 px-4 rounded-xl bg-[#FAFAF8] border border-[#E5E5E5] text-xs font-semibold text-[#171717] group-hover:bg-[#171717] group-hover:text-white group-hover:border-[#171717] transition-all duration-200 flex items-center justify-center gap-2 shadow-xs"
        >
          <span>View Case Study</span>
          <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </button>

        {project.figmaUrl && (
          <a
            href={project.figmaUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.figmaLabel ?? 'Open in Figma'} for ${project.name}`}
            title={project.figmaLabel ?? 'Open in Figma'}
            className="py-3 px-3.5 rounded-xl bg-white border border-[#E5E5E5] text-xs font-semibold text-[#171717] hover:border-[#7C3AED] hover:text-[#7C3AED] transition-all duration-200 inline-flex items-center gap-1.5 shadow-xs shrink-0"
          >
            <Figma className="w-4 h-4" />
            <span className="hidden sm:inline">Figma</span>
          </a>
        )}

        {!project.figmaUrl && project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visit live site for ${project.name}`}
            title="Visit Live Project"
            className="py-3 px-3.5 rounded-xl bg-white border border-[#E5E5E5] text-xs font-semibold text-[#171717] hover:border-[#7C3AED] hover:text-[#7C3AED] transition-all duration-200 inline-flex items-center gap-1.5 shadow-xs shrink-0"
          >
            <Sparkles className="w-4 h-4" />
            <span className="hidden sm:inline">Live</span>
          </a>
        )}
      </div>
    </motion.div>
  );
};
