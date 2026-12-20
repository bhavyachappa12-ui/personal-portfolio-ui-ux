import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ArrowUpRight, ChevronLeft, ChevronRight, Clock, LayoutGrid, Figma, Sparkles, CheckCircle2, Layers, Cpu, ShieldAlert, Target, Lightbulb, Compass, Award } from 'lucide-react';
import { Project } from '../data/projects';
import { ImageWithFallback } from './ImageWithFallback';
import { FinanceWireframes, FINANCE_SCREENS } from './FinanceWireframes';
import { EmailTemplateShowcase } from './EmailTemplateShowcase';
import { RaituVedikaShowcase } from './RaituVedikaShowcase';
import { NyxWireframesShowcase, NYX_SCREENS } from './NyxWireframesShowcase';

interface ProjectDetailsProps {
  project: Project | null;
  onClose: () => void;
  onSelectProject?: (project: Project) => void;
  prevProject?: Project | null;
  nextProject?: Project | null;
  currentIndex?: number;
  totalCount?: number;
}

export const ProjectDetails: React.FC<ProjectDetailsProps> = ({
  project,
  onClose,
  onSelectProject,
  prevProject = null,
  nextProject = null,
  currentIndex = -1,
  totalCount = 0,
}) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (project && scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [project?.id]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const caseStudySections = [
    { number: '01', title: 'Overview', content: project.caseStudy.overview, icon: Compass },
    { number: '02', title: 'Problem Statement', content: project.caseStudy.problem, icon: ShieldAlert },
    { number: '03', title: 'User Needs', content: project.caseStudy.userNeeds, icon: Target },
    { number: '04', title: 'User Research', content: project.caseStudy.research, icon: Cpu },
    { number: '05', title: 'Design Goals', content: project.caseStudy.designGoals, icon: Lightbulb },
    { number: '06', title: 'Wireframes & Architecture', content: project.caseStudy.wireframes, icon: Layers },
    { number: '07', title: 'High-Fidelity Interface', content: project.caseStudy.highFidelityDesign, icon: Figma },
    { number: '08', title: 'Interactive Prototype', content: project.caseStudy.prototype, icon: Sparkles },
    { number: '09', title: 'Design Challenges', content: project.caseStudy.challenges, icon: ShieldAlert },
    { number: '10', title: 'Final Solution', content: project.caseStudy.finalSolution, icon: CheckCircle2 },
    { number: '11', title: 'Key Learnings', content: project.caseStudy.learnings, icon: Award },
  ];

  return (
    <AnimatePresence>
      <div
        ref={scrollContainerRef}
        className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex justify-center items-start p-2 sm:p-4 md:p-6 lg:p-10"
      >

        {/* Overlay Backdrop Click */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 -z-10"
        />

        {/* Case Study Modal Dialog */}
        <motion.div
          key={project.id}
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.98 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="bg-[#FAFAF8] w-full max-w-5xl rounded-2xl md:rounded-3xl border border-[#E5E5E5] shadow-2xl overflow-hidden my-6"
        >

          {/* Sticky Header */}
          <div className="sticky top-0 z-20 bg-white/90 backdrop-blur-md px-4 sm:px-6 py-4 border-b border-[#E5E5E5] flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <span className="w-2.5 h-2.5 rounded-full bg-[#7C3AED] shrink-0" />
              <div className="min-w-0">
                <span className="text-[11px] font-mono font-bold text-[#7C3AED] uppercase block truncate">
                  {project.category}
                </span>
                <h3 className="text-sm sm:text-base font-bold text-[#171717] truncate">
                  {project.name} — UX Case Study
                </h3>
              </div>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              {onSelectProject && prevProject && nextProject && totalCount > 1 && (
                <div className="hidden sm:flex items-center gap-1 mr-1 pr-2 border-r border-[#E5E5E5]">
                  <button
                    type="button"
                    onClick={() => onSelectProject(prevProject)}
                    aria-label={`Previous project: ${prevProject.name}`}
                    title={`Previous: ${prevProject.name}`}
                    className="p-1.5 rounded-full bg-[#FAFAF8] border border-[#E5E5E5] text-[#171717] hover:border-[#7C3AED] hover:text-[#7C3AED] transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span className="text-[11px] font-mono text-[#666666] px-1.5 tabular-nums">
                    {currentIndex + 1} / {totalCount}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectProject(nextProject)}
                    aria-label={`Next project: ${nextProject.name}`}
                    title={`Next: ${nextProject.name}`}
                    className="p-1.5 rounded-full bg-[#FAFAF8] border border-[#E5E5E5] text-[#171717] hover:border-[#7C3AED] hover:text-[#7C3AED] transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}

              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-full bg-[#FAFAF8] hover:bg-slate-200 text-[#171717] transition-colors"
                aria-label="Close Case Study"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="p-6 sm:p-8 md:p-10 space-y-10">

            {/* Case Study Hero Header */}
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                {project.status && (
                  <span
                    className={`px-3 py-1 rounded-full border font-bold ${
                      project.status === 'Completed'
                        ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                        : project.status === 'First Design'
                        ? 'bg-blue-50 text-blue-700 border-blue-200'
                        : 'bg-amber-100 text-amber-900 border-amber-300'
                    }`}
                  >
                    {project.status === 'Completed'
                      ? '✓ '
                      : project.status === 'First Design'
                      ? '★ '
                      : ''}
                    {project.status}
                  </span>
                )}
                <span className="px-3 py-1 rounded-full bg-purple-50 text-[#7C3AED] border border-purple-200 font-semibold">
                  Role: {project.role}
                </span>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#171717] text-white font-semibold hover:bg-[#7C3AED] transition-colors"
                  >
                    <span>Visit Live Project</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
                {project.figmaUrl && (
                  <a
                    href={project.figmaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#171717] text-white font-semibold hover:bg-[#7C3AED] transition-colors"
                  >
                    <Figma className="w-3.5 h-3.5" />
                    <span>{project.figmaLabel ?? 'Open in Figma'}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#171717] tracking-tight">
                {project.name}
              </h1>

              <p className="text-base sm:text-lg text-[#666666] leading-relaxed max-w-3xl">
                {project.description}
              </p>

              {/* Tools Tags */}
              <div className="flex flex-wrap items-center gap-2 pt-2">
                <span className="text-xs font-mono font-bold text-[#171717] mr-2">Tools Used:</span>
                {project.tools.map((tool) => (
                  <span
                    key={tool}
                    className="px-3 py-1 rounded-lg bg-white border border-[#E5E5E5] text-xs font-medium text-[#171717]"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            {/* At-a-Glance Summary Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1.6fr] gap-3">
              <div className="p-4 rounded-2xl bg-white border border-[#E5E5E5] flex items-start gap-3 shadow-xs">
                <div className="w-9 h-9 rounded-xl bg-[#FAFAF8] border border-[#E5E5E5] flex items-center justify-center text-[#7C3AED] shrink-0">
                  <LayoutGrid className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#666666] block">
                    Scope / Screens
                  </span>
                  <span className="text-sm font-bold text-[#171717] leading-snug block mt-0.5">
                    {project.atAGlance.screens}
                  </span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-[#E5E5E5] flex items-start gap-3 shadow-xs">
                <div className="w-9 h-9 rounded-xl bg-[#FAFAF8] border border-[#E5E5E5] flex items-center justify-center text-[#7C3AED] shrink-0">
                  <Clock className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#666666] block">
                    Stage / Timeline
                  </span>
                  <span className="text-sm font-bold text-[#171717] leading-snug block mt-0.5">
                    {project.atAGlance.timeline}
                  </span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-[#E5E5E5] flex items-start gap-3 shadow-xs sm:col-span-2 lg:col-span-1">
                <div className="w-9 h-9 rounded-xl bg-purple-50 border border-purple-200 flex items-center justify-center text-[#7C3AED] shrink-0">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#7C3AED] font-bold block">
                    Key Takeaway
                  </span>
                  <span className="text-xs sm:text-sm font-medium text-[#171717] leading-snug block mt-0.5">
                    {project.atAGlance.takeaway}
                  </span>
                </div>
              </div>
            </div>

            {/* Main Visual Image Showcase */}
            {project.id === 'nyx' ? (
              <div className="preserve-light-mockup rounded-2xl overflow-hidden border border-[#E5E5E5] bg-gradient-to-br from-[#F3EFE8] via-[#EBE5DC] to-[#E2DDD5] shadow-sm p-4 sm:p-6">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 items-center">
                  {[NYX_SCREENS[0], NYX_SCREENS[6], NYX_SCREENS[9], NYX_SCREENS[12]].map((screen) => (
                    <div
                      key={screen.src}
                      className="rounded-xl overflow-hidden bg-[#EFECE6] border border-black/10 shadow-md aspect-[9/19]"
                    >
                      <img
                        src={screen.src}
                        alt={`NYX ${screen.title}`}
                        className="w-full h-full object-contain object-top"
                      />
                    </div>
                  ))}
                </div>
              </div>
            ) : project.id === 'finance-app' ? (
              <div className="preserve-light-mockup rounded-2xl overflow-hidden border border-[#E5E5E5] bg-gradient-to-br from-[#EEF2FF] via-[#F8FAFC] to-[#DBEAFE] shadow-sm p-4 sm:p-6">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 items-center">
                  {FINANCE_SCREENS.map((screen) => (
                    <div
                      key={screen.highFiSrc}
                      className="rounded-xl overflow-hidden bg-white border border-blue-400/50 shadow-md aspect-[9/19]"
                    >
                      <img
                        src={screen.highFiSrc}
                        alt={`Finance App ${screen.title} high-fidelity`}
                        className="w-full h-full object-contain object-top"
                      />
                    </div>
                  ))}
                </div>
              </div>
            ) : project.id === 'email-template' ? (
              <div className="preserve-light-mockup rounded-2xl overflow-hidden border border-[#E5E5E5] bg-gradient-to-br from-[#EFF6FF] via-[#F8FAFC] to-[#DBEAFE] shadow-sm p-4 sm:p-6 flex items-center justify-center">
                <div className="h-80 sm:h-[420px] rounded-xl overflow-hidden bg-white border border-blue-200/90 shadow-lg p-1.5">
                  <img
                    src={project.image}
                    alt="Email Template newsletter Figma wireframe"
                    className="h-full w-auto object-contain object-top rounded-lg"
                  />
                </div>
              </div>
            ) : (
              <div className="rounded-2xl overflow-hidden border border-[#E5E5E5] bg-white shadow-sm min-h-[280px]">
                <ImageWithFallback
                  src={project.image}
                  alt={project.name}
                  type={project.id as any}
                  title={project.name}
                  category={project.category}
                  className="w-full h-80 sm:h-96"
                />
              </div>
            )}

            {/* Complete 16-Screen Wireframe Showcase for NYX */}
            {project.id === 'nyx' && (
              <div className="pt-2">
                <NyxWireframesShowcase />
              </div>
            )}

            {/* Special Interactive Wireframes Section for Finance App */}
            {project.id === 'finance-app' && (
              <div className="pt-2">
                <FinanceWireframes />
              </div>
            )}

            {/* Special Interactive Figma Template Showcase for Email Template */}
            {project.id === 'email-template' && (
              <div className="pt-2">
                <EmailTemplateShowcase />
              </div>
            )}

            {/* Screenshots Gallery for Raitu Vedika */}
            {project.id === 'raitu-vedika' && project.gallery && (
              <div className="pt-2">
                <RaituVedikaShowcase gallery={project.gallery} liveUrl={project.liveUrl} />
              </div>
            )}

            {/* 11 Case Study Sections Grid */}
            <div className="space-y-8 pt-4">
              <div className="border-b border-[#E5E5E5] pb-3">
                <h2 className="text-xl font-bold text-[#171717] flex items-center gap-2">
                  <Figma className="w-5 h-5 text-[#7C3AED]" />
                  <span>Case Study Breakdown (01 – 11)</span>
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {caseStudySections.map((sec) => {
                  const IconComponent = sec.icon;
                  return (
                    <div
                      key={sec.number}
                      className="p-6 rounded-2xl bg-white border border-[#E5E5E5] shadow-xs space-y-3 hover:border-[#7C3AED]/40 transition-all duration-200"
                    >
                      <div className="flex items-center justify-between pb-2 border-b border-[#E5E5E5]">
                        <div className="flex items-center gap-2">
                          <IconComponent className="w-4 h-4 text-[#7C3AED]" />
                          <h3 className="text-base font-bold text-[#171717]">
                            {sec.title}
                          </h3>
                        </div>
                        <span className="text-xs font-mono font-bold text-[#7C3AED] bg-purple-50 px-2 py-0.5 rounded border border-purple-200">
                          {sec.number}
                        </span>
                      </div>

                      <p className="text-xs sm:text-sm text-[#666666] leading-relaxed">
                        {sec.content}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Next / Previous Project Navigation */}
            {onSelectProject && prevProject && nextProject && totalCount > 1 && (
              <div className="pt-6 border-t border-[#E5E5E5] grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => onSelectProject(prevProject)}
                  className="group p-4 rounded-2xl bg-white border border-[#E5E5E5] hover:border-[#7C3AED] transition-all text-left flex items-center gap-3 shadow-xs"
                >
                  <span className="w-9 h-9 rounded-full bg-[#FAFAF8] border border-[#E5E5E5] flex items-center justify-center text-[#171717] group-hover:bg-[#7C3AED] group-hover:text-white group-hover:border-[#7C3AED] transition-colors shrink-0">
                    <ChevronLeft className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <span className="text-[10px] font-mono uppercase text-[#666666] block">
                      Previous Project
                    </span>
                    <span className="text-sm font-bold text-[#171717] group-hover:text-[#7C3AED] transition-colors truncate block">
                      {prevProject.name}
                    </span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => onSelectProject(nextProject)}
                  className="group p-4 rounded-2xl bg-white border border-[#E5E5E5] hover:border-[#7C3AED] transition-all text-right flex items-center justify-end gap-3 shadow-xs"
                >
                  <div className="min-w-0">
                    <span className="text-[10px] font-mono uppercase text-[#666666] block">
                      Next Project
                    </span>
                    <span className="text-sm font-bold text-[#171717] group-hover:text-[#7C3AED] transition-colors truncate block">
                      {nextProject.name}
                    </span>
                  </div>
                  <span className="w-9 h-9 rounded-full bg-[#FAFAF8] border border-[#E5E5E5] flex items-center justify-center text-[#171717] group-hover:bg-[#7C3AED] group-hover:text-white group-hover:border-[#7C3AED] transition-colors shrink-0">
                    <ChevronRight className="w-4 h-4" />
                  </span>
                </button>
              </div>
            )}

            {/* Footer Action inside Modal */}
            <div className="pt-6 border-t border-[#E5E5E5] flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-xs font-mono text-[#666666]">
                Designed in Figma by Chappa Naga Venkata Bhavya
              </p>
              <button
                type="button"
                onClick={onClose}
                className="w-full sm:w-auto px-6 py-2.5 rounded-full bg-[#171717] text-white text-xs font-semibold hover:bg-[#7C3AED] transition-colors"
              >
                Close Case Study
              </button>
            </div>

          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
