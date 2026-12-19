import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Layers,
  LayoutTemplate,
  Lightbulb,
  Mail,
  Maximize2,
  MousePointerClick,
  Share2,
  X,
} from 'lucide-react';

export const EMAIL_TEMPLATE_IMAGE =
  '/assets/aistudio/Screenshot_2026-12-19_194418_a409ab03.png';

interface TemplateSectionSpec {
  step: string;
  title: string;
  detail: string;
  note: string;
  icon: React.ComponentType<{ className?: string }>;
}

const EMAIL_SECTIONS: TemplateSectionSpec[] = [
  {
    step: '01',
    title: 'Header Banner',
    detail: 'High-contrast electric blue hero block ("Your Company Name") with tagline.',
    note: 'Brand anchor',
    icon: LayoutTemplate,
  },
  {
    step: '02',
    title: 'Welcome & Intro',
    detail: 'Clear greeting ("Welcome to Our Newsletter!") paired with concise intro copy.',
    note: 'Readable hierarchy',
    icon: Mail,
  },
  {
    step: '03',
    title: 'Key Highlights Callout',
    detail: 'Soft blue left-accented card listing three scannable checkmark benefits.',
    note: 'Quick scan',
    icon: CheckCircle2,
  },
  {
    step: '04',
    title: 'Primary CTA Button',
    detail: 'Centered rounded blue "Get Started" button surrounded by breathing room.',
    note: 'Single focus',
    icon: MousePointerClick,
  },
  {
    step: '05',
    title: '3-Column Feature Grid',
    detail: 'Stay Connected, Exclusive Content, and Expert Insights with circular icon badges.',
    note: 'Value trio',
    icon: Lightbulb,
  },
  {
    step: '06',
    title: 'Footer & Preferences',
    detail: 'Team sign-off, social links, street address, Unsubscribe & Update Preferences.',
    note: 'Compliant footer',
    icon: Share2,
  },
];

export const EmailTemplateShowcase: React.FC = () => {
  const [showSpecs, setShowSpecs] = useState<boolean>(true);
  const [isLightboxOpen, setIsLightboxOpen] = useState<boolean>(false);

  useEffect(() => {
    if (!isLightboxOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        setIsLightboxOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown, true);
    return () => window.removeEventListener('keydown', handleKeyDown, true);
  }, [isLightboxOpen]);

  return (
    <div className="preserve-light-mockup w-full bg-slate-900 rounded-2xl md:rounded-3xl p-4 sm:p-6 md:p-8 text-white border border-slate-800 shadow-xl overflow-hidden space-y-6">
      {/* Control Bar Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-blue-500/20 text-blue-300 border border-blue-500/30 uppercase tracking-wide">
              Real Figma Frame · Card
            </span>
            <span className="text-xs font-mono text-slate-400">
              Click the wireframe to inspect fullscreen
            </span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
            Email Newsletter Template Wireframe
          </h3>
        </div>

        {/* Toggle Specs Panel */}
        <div className="flex items-center p-1 bg-slate-800/80 rounded-xl border border-slate-700/80 text-xs font-medium shrink-0">
          <button
            type="button"
            onClick={() => setShowSpecs(true)}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg transition-all ${
              showSpecs
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Section Specs</span>
          </button>
          <button
            type="button"
            onClick={() => setShowSpecs(false)}
            className={`px-3.5 py-1.5 rounded-lg transition-all ${
              !showSpecs
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            Clean Preview
          </button>
        </div>
      </div>

      {/* Real Screenshot + Optional Modular Specs Grid */}
      <div
        className={`grid gap-6 items-start ${
          showSpecs ? 'grid-cols-1 lg:grid-cols-[minmax(0,1fr)_320px]' : 'grid-cols-1'
        }`}
      >
        {/* Real Uploaded Figma Frame */}
        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => setIsLightboxOpen(true)}
            aria-label="Open full-size Email Template Figma wireframe"
            className="group relative w-full max-w-[460px] rounded-2xl overflow-hidden bg-white border border-slate-700 hover:border-blue-400 shadow-2xl transition-all p-2 text-left"
          >
            <div className="flex items-center justify-between px-2.5 pb-2 border-b border-slate-100 text-[10px] font-mono text-slate-500">
              <span>figma / newsletter / Card</span>
              <span className="text-blue-600 font-semibold">606 × 740</span>
            </div>
            <div className="relative pt-2 bg-white flex items-center justify-center">
              <img
                src={EMAIL_TEMPLATE_IMAGE}
                alt="Email Template newsletter Figma wireframe design"
                className="w-full h-auto object-contain object-top rounded-lg group-hover:scale-[1.01] transition-transform duration-300"
              />
              <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-900/85 text-white text-[11px] font-medium opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity shadow-md">
                <Maximize2 className="w-3.5 h-3.5" />
                <span>Inspect</span>
              </span>
            </div>
          </button>
        </div>

        {/* Modular Breakdown Panel */}
        {showSpecs && (
          <div className="space-y-3">
            <div className="flex items-center justify-between px-1">
              <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-blue-300">
                Modular Layout Breakdown (6 Blocks)
              </h4>
            </div>
            <div className="space-y-2.5">
              {EMAIL_SECTIONS.map((sec) => {
                const Icon = sec.icon;
                return (
                  <div
                    key={sec.step}
                    className="p-3.5 rounded-xl bg-slate-800/70 border border-slate-700/80 space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="w-6 h-6 rounded-lg bg-blue-500/20 border border-blue-500/30 flex items-center justify-center text-blue-300 shrink-0">
                          <Icon className="w-3.5 h-3.5" />
                        </span>
                        <span className="text-xs font-bold text-white">{sec.title}</span>
                      </div>
                      <span className="text-[10px] font-mono text-slate-400">{sec.step}</span>
                    </div>
                    <p className="text-[11px] text-slate-300 leading-relaxed">{sec.detail}</p>
                    <div className="text-[10px] font-mono text-blue-300/90">{sec.note}</div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Fullscreen Lightbox */}
      {isLightboxOpen && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 flex flex-col items-center justify-center p-4 sm:p-6"
          onClick={() => setIsLightboxOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Email Template full-size wireframe preview"
        >
          <div
            className="relative w-full max-w-2xl flex flex-col items-center gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full flex items-center justify-between gap-3 text-white">
              <div>
                <span className="text-[11px] font-mono text-blue-300 uppercase tracking-wider block">
                  Real Figma Frame · Card
                </span>
                <h4 className="text-base sm:text-lg font-bold">
                  Email Newsletter Template Wireframe
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setIsLightboxOpen(false)}
                aria-label="Close wireframe preview"
                className="p-2 rounded-full bg-slate-800 border border-slate-700 text-white hover:bg-blue-600 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="h-[74vh] sm:h-[78vh] w-full max-w-[520px] rounded-2xl overflow-hidden bg-white border border-slate-700 shadow-2xl flex items-center justify-center p-2">
              <img
                src={EMAIL_TEMPLATE_IMAGE}
                alt="Email Template newsletter Figma wireframe design full size"
                className="max-h-full max-w-full object-contain rounded-lg"
              />
            </div>

            <p className="text-xs sm:text-sm text-slate-300 text-center max-w-lg">
              Single-column responsive newsletter layout designed in Figma with a blue brand header, Key Highlights callout box, Get Started CTA, 3-column feature row, and compliant footer.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
