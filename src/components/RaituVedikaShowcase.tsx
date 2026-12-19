import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, Maximize2, X, Sprout } from 'lucide-react';
import { ProjectGalleryItem } from '../data/projects';

interface RaituVedikaShowcaseProps {
  gallery: ProjectGalleryItem[];
  liveUrl?: string;
}

export const RaituVedikaShowcase: React.FC<RaituVedikaShowcaseProps> = ({ gallery, liveUrl }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);

  useEffect(() => {
    if (!isZoomed) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        setIsZoomed(false);
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev - 1 + gallery.length) % gallery.length);
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev + 1) % gallery.length);
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [isZoomed, gallery.length]);

  if (!gallery || gallery.length === 0) return null;

  const activeSlide = gallery[activeIndex];
  const goPrev = () => setActiveIndex((prev) => (prev - 1 + gallery.length) % gallery.length);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % gallery.length);

  return (
    <div className="space-y-5">
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E5E5E5] pb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700">
            <Sprout className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-[#171717]">
              Project Screenshots Gallery ({gallery.length} Screens)
            </h2>
            <p className="text-xs text-[#666666]">
              Explore the completed E-Raitu Vedika Cooperative Farming Portal screens.
            </p>
          </div>
        </div>

        {liveUrl && (
          <a
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-emerald-700 text-white text-xs font-semibold hover:bg-emerald-800 transition-colors shrink-0"
          >
            <span>Open Live App</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        )}
      </div>

      {/* Main Active Screenshot Viewer */}
      <div className="rounded-2xl bg-white border border-[#E5E5E5] overflow-hidden shadow-xs">
        <div className="relative bg-slate-100 flex items-center justify-center min-h-[260px] sm:min-h-[380px] max-h-[520px] overflow-hidden">
          <img
            src={activeSlide.src}
            alt={`Raitu Vedika — ${activeSlide.title}`}
            className="w-full h-full max-h-[520px] object-contain"
          />

          {/* Prev / Next Overlay Controls */}
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous screenshot"
            className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/95 border border-[#E5E5E5] text-[#171717] shadow-sm flex items-center justify-center hover:bg-[#7C3AED] hover:text-white hover:border-[#7C3AED] transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next screenshot"
            className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/95 border border-[#E5E5E5] text-[#171717] shadow-sm flex items-center justify-center hover:bg-[#7C3AED] hover:text-white hover:border-[#7C3AED] transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          {/* Zoom Button */}
          <button
            type="button"
            onClick={() => setIsZoomed(true)}
            aria-label="View full screen screenshot"
            className="absolute top-3 right-3 px-3 py-1.5 rounded-lg bg-[#171717]/85 text-white text-xs font-medium flex items-center gap-1.5 hover:bg-[#7C3AED] transition-colors"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Expand</span>
          </button>

          {/* Counter */}
          <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded-md bg-[#171717]/85 text-white text-[11px] font-mono">
            {activeIndex + 1} / {gallery.length}
          </div>
        </div>

        {/* Active Caption Bar */}
        <div className="p-4 sm:p-5 border-t border-[#E5E5E5] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="text-sm sm:text-base font-bold text-[#171717]">
              {activeSlide.title}
            </h3>
            <p className="text-xs sm:text-sm text-[#666666] mt-0.5 leading-relaxed">
              {activeSlide.caption}
            </p>
          </div>
        </div>
      </div>

      {/* Clickable Thumbnail Strip */}
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-7 gap-2.5">
        {gallery.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={item.src}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`group relative rounded-xl overflow-hidden border transition-all text-left bg-white ${
                isActive
                  ? 'border-[#7C3AED] ring-2 ring-[#7C3AED]/20 shadow-xs'
                  : 'border-[#E5E5E5] hover:border-[#7C3AED]/50 opacity-80 hover:opacity-100'
              }`}
              aria-label={`View screenshot ${idx + 1}: ${item.title}`}
            >
              <div className="aspect-16/10 overflow-hidden bg-slate-100">
                <img
                  src={item.src}
                  alt={item.title}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <span className="block px-1.5 py-1 text-[10px] font-medium text-[#171717] truncate">
                {idx + 1}. {item.title}
              </span>
            </button>
          );
        })}
      </div>

      {/* Fullscreen Lightbox */}
      {isZoomed && (
        <div
          className="fixed inset-0 z-[70] bg-black/90 flex flex-col items-center justify-center p-4 sm:p-8"
          onClick={() => setIsZoomed(false)}
          role="dialog"
          aria-modal="true"
          aria-label={activeSlide.title}
        >
          <button
            type="button"
            onClick={() => setIsZoomed(false)}
            aria-label="Close full screen preview"
            className="absolute top-4 right-4 p-2.5 rounded-full bg-white/15 text-white hover:bg-white/25 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <img
            src={activeSlide.src}
            alt={activeSlide.title}
            className="max-w-full max-h-[82vh] object-contain rounded-lg shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />

          <div
            className="mt-4 text-center max-w-2xl space-y-1"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="text-sm font-bold text-white">
              {activeIndex + 1} / {gallery.length} — {activeSlide.title}
            </p>
            <p className="text-xs text-slate-300">{activeSlide.caption}</p>
          </div>
        </div>
      )}
    </div>
  );
};
