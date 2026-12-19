import React, { useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Maximize2, X, Sparkles } from 'lucide-react';

export interface FinanceScreenPair {
  step: string;
  title: string;
  caption: string;
  lowFiSrc: string;
  highFiSrc: string;
}

export const FINANCE_SCREENS: FinanceScreenPair[] = [
  {
    step: '01',
    title: 'Login',
    caption: 'Evolved from a basic placeholder box into a crisp branded banking sign-in with Remember Me and password visibility.',
    lowFiSrc: '/assets/aistudio/Screenshot_2026-12-19_193204_40d99bc3.png',
    highFiSrc: '/assets/aistudio/Screenshot_2026-12-19_193308_dcc0014b.png',
  },
  {
    step: '02',
    title: 'Dashboard',
    caption: 'Upgraded the grayscale balance block into a vibrant electric-blue card with quick actions and bottom tab navigation.',
    lowFiSrc: '/assets/aistudio/Screenshot_2026-12-19_193219_f158a2f0.png',
    highFiSrc: '/assets/aistudio/Screenshot_2026-12-19_193407_1aa39051.png',
  },
  {
    step: '03',
    title: 'Transfer Money',
    caption: 'Added a clear send-icon visual anchor, refined input styling, and high-contrast primary action hierarchy.',
    lowFiSrc: '/assets/aistudio/Screenshot_2026-12-19_193229_f2d088cc.png',
    highFiSrc: '/assets/aistudio/Screenshot_2026-12-19_193427_929d1213.png',
  },
  {
    step: '04',
    title: 'Confirmation',
    caption: 'Transformed the simple checkmark screen into a reassuring emerald payment confirmation with celebratory confetti.',
    lowFiSrc: '/assets/aistudio/Screenshot_2026-12-19_193247_465ffd01.png',
    highFiSrc: '/assets/aistudio/Screenshot_2026-12-19_193445_039910a0.png',
  },
];

interface LightboxEntry {
  src: string;
  title: string;
  fidelity: 'Low-Fidelity' | 'High-Fidelity';
  step: string;
  caption: string;
}

const ALL_LIGHTBOX_ENTRIES: LightboxEntry[] = [
  ...FINANCE_SCREENS.map((s) => ({
    src: s.lowFiSrc,
    title: s.title,
    fidelity: 'Low-Fidelity' as const,
    step: s.step,
    caption: s.caption,
  })),
  ...FINANCE_SCREENS.map((s) => ({
    src: s.highFiSrc,
    title: s.title,
    fidelity: 'High-Fidelity' as const,
    step: s.step,
    caption: s.caption,
  })),
];

export const FinanceWireframes: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'comparison' | 'low-fi' | 'high-fi'>('comparison');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const openLightbox = (src: string) => {
    const idx = ALL_LIGHTBOX_ENTRIES.findIndex((item) => item.src === src);
    if (idx !== -1) setLightboxIdx(idx);
  };

  useEffect(() => {
    if (lightboxIdx === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        setLightboxIdx(null);
      } else if (e.key === 'ArrowRight') {
        e.stopPropagation();
        setLightboxIdx((prev) =>
          prev === null ? null : (prev + 1) % ALL_LIGHTBOX_ENTRIES.length
        );
      } else if (e.key === 'ArrowLeft') {
        e.stopPropagation();
        setLightboxIdx((prev) =>
          prev === null
            ? null
            : (prev - 1 + ALL_LIGHTBOX_ENTRIES.length) % ALL_LIGHTBOX_ENTRIES.length
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown, true);
    return () => window.removeEventListener('keydown', handleKeyDown, true);
  }, [lightboxIdx]);

  const activeLightbox = lightboxIdx !== null ? ALL_LIGHTBOX_ENTRIES[lightboxIdx] : null;

  return (
    <div className="preserve-light-mockup w-full bg-slate-900 rounded-2xl md:rounded-3xl p-4 sm:p-6 md:p-8 text-white border border-slate-800 shadow-xl overflow-hidden space-y-6">
      {/* Top Controls Header */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-blue-500/20 text-blue-300 border border-blue-500/30 uppercase tracking-wide">
              <Sparkles className="w-3 h-3" />
              First UI/UX Design
            </span>
            <span className="text-xs font-mono text-slate-400">
              8 Real Figma Screens · Click any frame to inspect
            </span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
            Finance App: Low-Fidelity vs. High-Fidelity Wireframes
          </h3>
        </div>

        {/* View Mode Toggle Buttons */}
        <div className="flex items-center p-1 bg-slate-800/80 rounded-xl border border-slate-700/80 text-xs font-medium self-stretch sm:self-auto justify-center">
          {(
            [
              { id: 'comparison', label: 'Comparison' },
              { id: 'low-fi', label: 'Low-Fi (4)' },
              { id: 'high-fi', label: 'High-Fi (4)' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-3.5 py-1.5 rounded-lg transition-all ${
                activeTab === tab.id
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Side-by-Side Comparison View */}
      {activeTab === 'comparison' && (
        <div className="space-y-5">
          {FINANCE_SCREENS.map((pair) => (
            <div
              key={pair.step}
              className="p-4 sm:p-5 rounded-2xl bg-slate-800/60 border border-slate-700/80 space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
                <div className="flex items-center gap-2.5">
                  <span className="px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 border border-blue-500/30 text-[10px] font-mono font-bold">
                    {pair.step}
                  </span>
                  <h4 className="text-sm sm:text-base font-bold text-white">{pair.title}</h4>
                </div>
                <p className="text-[11px] sm:text-xs text-slate-400 max-w-xl">{pair.caption}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] gap-4 items-center">
                {/* Low-Fi */}
                <button
                  type="button"
                  onClick={() => openLightbox(pair.lowFiSrc)}
                  className="group flex flex-col gap-2 text-left bg-slate-900/60 border border-dashed border-slate-600 hover:border-slate-400 rounded-xl p-2.5 transition-all"
                >
                  <div className="flex items-center justify-between text-[10px] font-mono text-slate-300 px-1">
                    <span>LOW-FIDELITY</span>
                    <span className="text-slate-400">Grayscale</span>
                  </div>
                  <div className="relative w-full aspect-[9/19] max-h-[340px] mx-auto rounded-lg overflow-hidden bg-white border border-slate-700">
                    <img
                      src={pair.lowFiSrc}
                      alt={`Finance App ${pair.title} low-fidelity wireframe`}
                      loading="lazy"
                      className="w-full h-full object-contain object-top bg-white group-hover:scale-[1.03] transition-transform duration-300"
                    />
                    <span className="absolute bottom-2 right-2 p-1.5 rounded-lg bg-slate-900/80 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                      <Maximize2 className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </button>

                {/* Arrow */}
                <div className="hidden sm:flex items-center justify-center w-9 h-9 rounded-full bg-blue-600/20 border border-blue-500/40 text-blue-300 shrink-0">
                  <ArrowRight className="w-4 h-4" />
                </div>

                {/* High-Fi */}
                <button
                  type="button"
                  onClick={() => openLightbox(pair.highFiSrc)}
                  className="group flex flex-col gap-2 text-left bg-slate-900/60 border border-blue-500/50 hover:border-blue-400 rounded-xl p-2.5 transition-all"
                >
                  <div className="flex items-center justify-between text-[10px] font-mono px-1">
                    <span className="text-blue-300 font-bold">HIGH-FIDELITY</span>
                    <span className="text-slate-400">Electric Blue</span>
                  </div>
                  <div className="relative w-full aspect-[9/19] max-h-[340px] mx-auto rounded-lg overflow-hidden bg-white border border-blue-500/30">
                    <img
                      src={pair.highFiSrc}
                      alt={`Finance App ${pair.title} high-fidelity UI`}
                      loading="lazy"
                      className="w-full h-full object-contain object-top bg-white group-hover:scale-[1.03] transition-transform duration-300"
                    />
                    <span className="absolute bottom-2 right-2 p-1.5 rounded-lg bg-slate-900/80 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                      <Maximize2 className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Single Fidelity Grid Views */}
      {(activeTab === 'low-fi' || activeTab === 'high-fi') && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {FINANCE_SCREENS.map((pair) => {
            const isHiFi = activeTab === 'high-fi';
            const src = isHiFi ? pair.highFiSrc : pair.lowFiSrc;
            return (
              <button
                key={`${activeTab}-${pair.step}`}
                type="button"
                onClick={() => openLightbox(src)}
                className={`group text-left bg-slate-800/70 rounded-2xl p-2.5 border transition-all flex flex-col gap-2.5 ${
                  isHiFi
                    ? 'border-blue-500/50 hover:border-blue-400'
                    : 'border-dashed border-slate-600 hover:border-slate-400'
                }`}
              >
                <div className="relative w-full aspect-[9/19] rounded-xl overflow-hidden bg-white border border-slate-700">
                  <img
                    src={src}
                    alt={`Finance App ${pair.title} ${isHiFi ? 'high-fidelity' : 'low-fidelity'}`}
                    loading="lazy"
                    className="w-full h-full object-contain object-top bg-white group-hover:scale-[1.03] transition-transform duration-300"
                  />
                  <span
                    className={`absolute top-2 left-2 px-1.5 py-0.5 rounded text-[10px] font-mono font-bold ${
                      isHiFi ? 'bg-blue-600 text-white' : 'bg-slate-900/85 text-slate-200'
                    }`}
                  >
                    {pair.step}
                  </span>
                  <span className="absolute bottom-2 right-2 p-1.5 rounded-lg bg-slate-900/80 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="w-3.5 h-3.5" />
                  </span>
                </div>
                <div className="px-0.5 space-y-0.5">
                  <div className="text-xs font-bold text-white truncate">{pair.title}</div>
                  <p className="text-[10.5px] text-slate-400 line-clamp-2 leading-snug">
                    {pair.caption}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Fullscreen Lightbox */}
      {activeLightbox && lightboxIdx !== null && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 flex flex-col items-center justify-center p-4 sm:p-6"
          onClick={() => setLightboxIdx(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`Finance App ${activeLightbox.title} ${activeLightbox.fidelity}`}
        >
          <div
            className="relative w-full max-w-4xl flex flex-col items-center gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full flex items-center justify-between gap-3 text-white">
              <div>
                <span className="text-[11px] font-mono text-blue-300 uppercase tracking-wider block">
                  {activeLightbox.fidelity} · Screen {activeLightbox.step} ({lightboxIdx + 1} /{' '}
                  {ALL_LIGHTBOX_ENTRIES.length})
                </span>
                <h4 className="text-base sm:text-lg font-bold">{activeLightbox.title}</h4>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Close wireframe preview"
                className="p-2 rounded-full bg-slate-800 border border-slate-700 text-white hover:bg-blue-600 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative flex items-center justify-center w-full gap-3 sm:gap-6">
              <button
                type="button"
                onClick={() =>
                  setLightboxIdx(
                    (lightboxIdx - 1 + ALL_LIGHTBOX_ENTRIES.length) % ALL_LIGHTBOX_ENTRIES.length
                  )
                }
                aria-label="Previous wireframe"
                className="p-2.5 rounded-full bg-slate-800/90 border border-slate-700 text-white hover:bg-blue-600 transition-colors shrink-0"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <div className="h-[68vh] sm:h-[74vh] max-w-[360px] w-full rounded-2xl overflow-hidden bg-white border border-slate-700 shadow-2xl flex items-center justify-center p-1">
                <img
                  src={activeLightbox.src}
                  alt={`Finance App ${activeLightbox.title} ${activeLightbox.fidelity}`}
                  className="max-h-full max-w-full object-contain rounded-xl"
                />
              </div>

              <button
                type="button"
                onClick={() => setLightboxIdx((lightboxIdx + 1) % ALL_LIGHTBOX_ENTRIES.length)}
                aria-label="Next wireframe"
                className="p-2.5 rounded-full bg-slate-800/90 border border-slate-700 text-white hover:bg-blue-600 transition-colors shrink-0"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 text-center max-w-lg">
              {activeLightbox.caption}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
