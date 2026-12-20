import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Download,
  CheckCircle2,
  FileText,
  Loader2,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  ExternalLink,
  Mail,
  MapPin,
} from 'lucide-react';
import { personalInfo } from '../data/config';
import { projects } from '../data/projects';
import { skillCategories } from '../data/skills';
import {
  EXPERIENCES,
  PROCESS_STEPS,
  PROJECT_BULLETS,
  RESUME_FILENAME,
  RESUME_SUMMARY,
  STRENGTHS,
  generateResumePdf,
} from '../utils/generateResumePdf';

interface ResumePreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const formatUrlLabel = (url: string) =>
  url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

const ZOOM_STEPS = [75, 90, 100, 115, 125] as const;

export const ResumePreviewModal: React.FC<ResumePreviewModalProps> = ({ isOpen, onClose }) => {
  const [zoom, setZoom] = useState<number>(100);
  const [downloadState, setDownloadState] = useState<'idle' | 'downloading' | 'done'>('idle');
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onCloseRef.current();
      }
    };
    window.addEventListener('keydown', handleKeyDown, true);

    return () => {
      window.removeEventListener('keydown', handleKeyDown, true);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  const handleDownload = async () => {
    if (downloadState === 'downloading') return;
    setDownloadState('downloading');
    try {
      await generateResumePdf();
      setDownloadState('done');
      window.setTimeout(() => setDownloadState('idle'), 2400);
    } catch {
      setDownloadState('idle');
    }
  };

  const handleZoomOut = () => {
    const prev = [...ZOOM_STEPS].reverse().find((step) => step < zoom);
    if (prev !== undefined) setZoom(prev);
  };

  const handleZoomIn = () => {
    const next = ZOOM_STEPS.find((step) => step > zoom);
    if (next !== undefined) setZoom(next);
  };

  const orderedProjects = [
    ...projects.filter((p) => p.id === 'raitu-vedika'),
    ...projects.filter((p) => p.id !== 'raitu-vedika'),
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[90] flex items-center justify-center p-2 sm:p-5 bg-black/70 backdrop-blur-xs"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Resume Preview"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl h-[90vh] max-h-[940px] bg-white border border-[#E5E5E5] rounded-2xl shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Modal Header */}
            <div className="px-4 sm:px-6 py-3 bg-[#FAFAF8] border-b border-[#E5E5E5] flex items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-white border border-[#E5E5E5] flex items-center justify-center text-[#171717] shrink-0">
                  <FileText className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm sm:text-base font-bold text-[#171717] truncate">
                    {RESUME_FILENAME}
                  </h3>
                  <p className="text-[11px] font-mono text-[#666666]">
                    Executive A4 Resume · Ready to share
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {/* Zoom Controls */}
                <div className="hidden md:flex items-center gap-1 bg-white border border-[#E5E5E5] rounded-full p-1">
                  <button
                    type="button"
                    onClick={handleZoomOut}
                    disabled={zoom === ZOOM_STEPS[0]}
                    aria-label="Zoom out"
                    className="p-1.5 rounded-full text-[#171717] hover:bg-[#FAFAF8] disabled:opacity-35 transition-colors"
                  >
                    <ZoomOut className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setZoom(100)}
                    title="Reset zoom to 100%"
                    className="px-2 text-[11px] font-mono font-semibold text-[#171717] hover:text-[#7C3AED] tabular-nums"
                  >
                    {zoom}%
                  </button>
                  <button
                    type="button"
                    onClick={handleZoomIn}
                    disabled={zoom === ZOOM_STEPS[ZOOM_STEPS.length - 1]}
                    aria-label="Zoom in"
                    className="p-1.5 rounded-full text-[#171717] hover:bg-[#FAFAF8] disabled:opacity-35 transition-colors"
                  >
                    <ZoomIn className="w-3.5 h-3.5" />
                  </button>
                  {zoom !== 100 && (
                    <button
                      type="button"
                      onClick={() => setZoom(100)}
                      aria-label="Reset zoom"
                      className="p-1.5 rounded-full text-[#666666] hover:text-[#7C3AED] transition-colors"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  onClick={handleDownload}
                  disabled={downloadState === 'downloading'}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold text-white transition-all active:scale-95 disabled:opacity-70 ${
                    downloadState === 'done'
                      ? 'bg-emerald-600'
                      : 'bg-[#171717] hover:bg-[#7C3AED]'
                  }`}
                >
                  {downloadState === 'downloading' ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span className="hidden sm:inline">Saving...</span>
                    </>
                  ) : downloadState === 'done' ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Downloaded</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Download PDF</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="p-2 rounded-full bg-white border border-[#E5E5E5] text-[#171717] hover:border-[#7C3AED] hover:text-[#7C3AED] transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Scrollable A4 Paper Preview Area */}
            <div className="preserve-light-mockup flex-1 overflow-auto bg-[#E5E7EB] p-3 sm:p-6 md:p-8">
              <div
                className="mx-auto transition-[max-width] duration-200 ease-out"
                style={{ maxWidth: `${Math.round(800 * (zoom / 100))}px` }}
              >
                {/* Classic Executive Monochrome A4 Sheet */}
                <article className="bg-white text-[#111827] shadow-2xl border border-gray-300 rounded-[2px] overflow-hidden">
                  {/* Thin Charcoal Top Rule */}
                  <div className="h-[5px] bg-[#111827]" />

                  {/* Clean White Header */}
                  <header className="bg-white border-b border-gray-200 px-6 sm:px-9 py-6 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div className="space-y-1 max-w-md">
                      <h1 className="text-xl sm:text-[26px] font-bold text-[#111827] tracking-tight leading-tight">
                        {personalInfo.name}
                      </h1>
                      <p className="text-xs sm:text-sm font-medium text-[#374151] tracking-wide">
                        {personalInfo.title}
                      </p>
                      <p className="text-[11px] sm:text-xs italic text-[#6B7280]">
                        {personalInfo.tagline}
                      </p>
                    </div>

                    <div className="flex flex-col sm:items-end gap-1 text-[11px] text-[#374151] shrink-0">
                      <a
                        href={`mailto:${personalInfo.email}`}
                        className="inline-flex items-center gap-1.5 underline decoration-gray-300 hover:text-[#111827]"
                      >
                        <Mail className="w-3 h-3 text-[#6B7280] sm:hidden" />
                        <span>{personalInfo.email}</span>
                      </a>
                      <span className="inline-flex items-center gap-1.5 text-[#6B7280]">
                        <MapPin className="w-3 h-3 text-[#6B7280] sm:hidden" />
                        <span>{personalInfo.location}</span>
                      </span>
                      <a
                        href={personalInfo.socials.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline decoration-gray-300 hover:text-[#111827]"
                      >
                        {formatUrlLabel(personalInfo.socials.linkedin)}
                      </a>
                      <a
                        href={personalInfo.socials.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline decoration-gray-300 hover:text-[#111827]"
                      >
                        {formatUrlLabel(personalInfo.socials.github)}
                      </a>
                      <a
                        href={personalInfo.socials.figma}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline decoration-gray-300 hover:text-[#111827]"
                      >
                        {formatUrlLabel(personalInfo.socials.figma)}
                      </a>
                    </div>
                  </header>

                  {/* Body Content */}
                  <div className="px-6 sm:px-9 py-6 space-y-5">
                    {/* Summary */}
                    <section className="pb-4 border-b border-gray-200 space-y-1.5">
                      <div className="flex items-center gap-2.5">
                        <h2 className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#1F2937]">
                          Summary
                        </h2>
                        <span className="w-8 h-px bg-[#1F2937]" />
                      </div>
                      <p className="text-xs leading-relaxed text-[#374151]">
                        {RESUME_SUMMARY}
                      </p>
                    </section>

                    {/* 2-Column Resume Grid separated by a crisp vertical hairline */}
                    <div className="grid grid-cols-1 md:grid-cols-[1.8fr_1fr] gap-6 md:gap-0 items-start">
                      {/* Left Column */}
                      <div className="space-y-6 md:pr-6">
                        {/* Experience & Training */}
                        <section className="space-y-3.5">
                          <h2 className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#1F2937] pb-1.5 border-b border-gray-300">
                            Experience &amp; Training
                          </h2>

                          <div className="space-y-4">
                            {EXPERIENCES.map((exp) => (
                              <div key={exp.title} className="space-y-1">
                                <div className="flex items-baseline justify-between gap-2 flex-wrap">
                                  <h3 className="text-sm font-bold text-[#111827]">
                                    {exp.title}
                                  </h3>
                                  <span className="text-[11px] text-[#6B7280] font-mono">
                                    {exp.period}
                                  </span>
                                </div>
                                <p className="text-[11px] font-semibold text-[#374151]">
                                  {exp.organization} &nbsp;|&nbsp; {exp.type}
                                </p>
                                <p className="text-xs text-[#374151] leading-relaxed">
                                  {exp.description}
                                </p>
                                <ul className="space-y-1 pt-0.5">
                                  {exp.highlights.map((item) => (
                                    <li
                                      key={item}
                                      className="flex items-start gap-2 text-[11px] text-[#374151] leading-snug"
                                    >
                                      <span className="w-1 h-1 rounded-full bg-[#374151] mt-[7px] shrink-0" />
                                      <span>{item}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                          </div>
                        </section>

                        {/* Selected Projects */}
                        <section className="space-y-3.5">
                          <h2 className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#1F2937] pb-1.5 border-b border-gray-300">
                            Selected Projects
                          </h2>

                          <div className="space-y-4">
                            {orderedProjects.map((project) => {
                              const bullets = PROJECT_BULLETS[project.id] ?? [project.description];
                              const isCompleted = project.status === 'Completed';
                              return (
                                <div
                                  key={project.id}
                                  className={`pl-3 border-l-2 space-y-1 ${
                                    isCompleted ? 'border-[#1F2937]' : 'border-gray-300'
                                  }`}
                                >
                                  <div className="flex items-center justify-between gap-2 flex-wrap">
                                    <div className="flex items-center gap-2 flex-wrap">
                                      <h3 className="text-sm font-bold text-[#111827]">
                                        {project.name}
                                      </h3>
                                      {isCompleted && (
                                        <span className="px-1.5 py-0.5 rounded-[2px] bg-gray-100 border border-gray-300 text-[#374151] text-[9px] font-semibold uppercase tracking-wider">
                                          Completed
                                        </span>
                                      )}
                                      {project.status === 'First Design' && (
                                        <span className="px-1.5 py-0.5 rounded-[2px] bg-gray-100 border border-gray-300 text-[#4B5563] text-[9px] font-semibold uppercase tracking-wider">
                                          First Design
                                        </span>
                                      )}
                                    </div>
                                    <span className="text-[10.5px] text-[#6B7280]">
                                      {project.role}
                                    </span>
                                  </div>

                                  <div className="flex items-center justify-between gap-2 flex-wrap text-[11px]">
                                    <span className="text-[#4B5563] font-medium">
                                      {project.category}
                                    </span>
                                    {project.liveUrl && (
                                      <a
                                        href={project.liveUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1 text-[#1F2937] underline decoration-gray-300 hover:text-black font-medium"
                                      >
                                        <span>{formatUrlLabel(project.liveUrl)}</span>
                                        <ExternalLink className="w-2.5 h-2.5" />
                                      </a>
                                    )}
                                    {!project.liveUrl && project.figmaUrl && (
                                      <a
                                        href={project.figmaUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1 text-[#1F2937] underline decoration-gray-300 hover:text-black font-medium"
                                      >
                                        <span>
                                          {project.figmaLabel?.includes('Prototype')
                                            ? 'Figma Prototype'
                                            : 'Figma (Dev Mode)'}
                                        </span>
                                        <ExternalLink className="w-2.5 h-2.5" />
                                      </a>
                                    )}
                                  </div>

                                  <ul className="space-y-1 pt-0.5">
                                    {bullets.map((b) => (
                                      <li
                                        key={b}
                                        className="flex items-start gap-2 text-[11px] text-[#374151] leading-snug"
                                      >
                                        <span className="w-1 h-1 rounded-full bg-[#6B7280] mt-[7px] shrink-0" />
                                        <span>{b}</span>
                                      </li>
                                    ))}
                                  </ul>

                                  <p className="text-[10.5px] font-semibold text-[#6B7280] pt-0.5">
                                    Tools: {project.tools.join(', ')}
                                  </p>
                                </div>
                              );
                            })}
                          </div>
                        </section>
                      </div>

                      {/* Right Column (clean vertical hairline divider, no heavy tinted card) */}
                      <aside className="md:border-l md:border-gray-200 md:pl-6 space-y-5">
                        {/* Education */}
                        <section className="space-y-1.5">
                          <h2 className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#1F2937] pb-1.5 border-b border-gray-300">
                            Education
                          </h2>
                          <h3 className="text-xs font-bold text-[#111827] leading-snug pt-0.5">
                            B.Tech — Computer Science &amp; Engineering
                          </h3>
                          <p className="text-[11px] font-semibold text-[#374151] leading-snug">
                            Jawaharlal Nehru Technological University Gurajada Vizianagaram
                          </p>
                          <p className="text-[10.5px] text-[#6B7280]">
                            2024 – 2028 &nbsp;|&nbsp; Vizianagaram, AP
                          </p>
                          <p className="text-[10.5px] italic text-[#4B5563]">
                            Currently Pursuing (3rd Year)
                          </p>
                          <p className="text-[10.5px] text-[#374151] leading-relaxed">
                            Focus: Algorithms, Web Technologies, Human-Computer Interaction &amp; Design Thinking.
                          </p>
                        </section>

                        {/* Skills & Tools */}
                        <section className="space-y-2.5">
                          <h2 className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#1F2937] pb-1.5 border-b border-gray-300">
                            Skills &amp; Tools
                          </h2>
                          {skillCategories.map((cat) => (
                            <div key={cat.title} className="space-y-1">
                              <h3 className="text-[10.5px] font-bold text-[#111827]">
                                {cat.title}
                              </h3>
                              <div className="flex flex-wrap gap-1">
                                {cat.skills.map((skill) => (
                                  <span
                                    key={skill.name}
                                    className="px-1.5 py-0.5 rounded-[2px] bg-gray-50 border border-gray-200 text-[10px] text-[#374151]"
                                  >
                                    {skill.name}
                                  </span>
                                ))}
                              </div>
                            </div>
                          ))}
                        </section>

                        {/* Design Process */}
                        <section className="space-y-2">
                          <h2 className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#1F2937] pb-1.5 border-b border-gray-300">
                            Design Process
                          </h2>
                          <div className="grid grid-cols-2 gap-1.5">
                            {PROCESS_STEPS.map((step) => (
                              <div
                                key={step.num}
                                className="px-2 py-1 rounded-[2px] bg-gray-50 border border-gray-200 text-[10px] flex items-center gap-1.5"
                              >
                                <span className="font-bold text-[#1F2937] font-mono">{step.num}</span>
                                <span className="text-[#374151] truncate">{step.label}</span>
                              </div>
                            ))}
                          </div>
                        </section>

                        {/* Core Strengths */}
                        <section className="space-y-2">
                          <h2 className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#1F2937] pb-1.5 border-b border-gray-300">
                            Core Strengths
                          </h2>
                          <ul className="space-y-2">
                            {STRENGTHS.map((s) => (
                              <li key={s.title} className="flex items-start gap-2">
                                <span className="w-1 h-1 rounded-full bg-[#374151] mt-1.5 shrink-0" />
                                <div>
                                  <span className="text-[11px] font-bold text-[#111827] block leading-tight">
                                    {s.title}
                                  </span>
                                  <span className="text-[10px] text-[#6B7280] leading-snug block">
                                    {s.desc}
                                  </span>
                                </div>
                              </li>
                            ))}
                          </ul>
                        </section>
                      </aside>
                    </div>
                  </div>

                  {/* Resume Footer */}
                  <footer className="px-6 sm:px-9 py-3 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-1 text-[10.5px] text-[#6B7280]">
                    <span>{personalInfo.name} &nbsp;|&nbsp; {personalInfo.title}</span>
                    <a
                      href={`mailto:${personalInfo.email}`}
                      className="hover:text-[#111827] underline decoration-gray-300"
                    >
                      {personalInfo.email}
                    </a>
                  </footer>
                </article>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="px-4 sm:px-6 py-2.5 bg-white border-t border-[#E5E5E5] flex items-center justify-between gap-3 text-[11px] text-[#666666] shrink-0">
              <span>Press Esc or click outside to close.</span>
              <span className="hidden sm:inline font-mono">
                Synced with downloadable A4 PDF
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
