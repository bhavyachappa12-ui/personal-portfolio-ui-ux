import React from 'react';
import { motion } from 'motion/react';
import { ArrowDown, ArrowUpRight, MousePointer, Layers, Grid, MapPin } from 'lucide-react';
import { HeroWorkspace3D } from './three/HeroWorkspace3D';

export const Hero: React.FC = () => {
  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative pt-28 md:pt-36 pb-16 md:pb-24 overflow-hidden">
      {/* Background Subtle Designer Grid Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-45 pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-center">

          {/* Left Column: Text & Content */}
          <div className="lg:col-span-6 space-y-7 text-left">
            {/* Small Greeting Badge */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white border border-[#E5E5E5] shadow-xs text-xs md:text-sm font-medium text-[#171717]"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
              <span>Hi, I'm Bhavya</span>
              <span className="text-slate-300 dark:text-slate-600">|</span>
              <span className="text-[#666666] flex items-center gap-1">
                <MapPin className="w-3 h-3 text-[#7C3AED]" /> Visakhapatnam, India
              </span>
            </motion.div>

            {/* Main Name, Role & Editorial Tagline */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="space-y-4"
            >
              <div className="space-y-2.5">
                <p className="text-xs sm:text-sm font-mono font-semibold tracking-wider uppercase text-[#7C3AED]">
                  UI/UX &amp; Product Designer · AI-Assisted UX · Web Developer
                </p>
                <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold text-[#171717] tracking-tight leading-[1.06]">
                  Chappa Naga Venkata Bhavya
                </h1>
              </div>

              <h2 className="font-serif-editorial italic text-2xl sm:text-3xl md:text-[2.1rem] font-normal text-[#2A2A2A] leading-[1.2] pl-4 border-l-2 border-[#7C3AED]/60 max-w-xl">
                Turning Creative Ideas into Simple, Meaningful Experiences.
              </h2>
            </motion.div>

            {/* Calm Supporting Description */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="text-sm sm:text-base text-[#666666] leading-relaxed max-w-lg font-normal"
            >
              I design and build simple, intuitive digital experiences across product design, AI-assisted UX, and responsive web development.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24 }}
              className="pt-1 flex flex-wrap items-center gap-3.5"
            >
              <button
                type="button"
                onClick={() => handleScrollTo('projects')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#171717] text-white text-sm font-semibold hover:bg-[#7C3AED] transition-all duration-200 shadow-sm hover:shadow-md hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>View My Work</span>
                <ArrowDown className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => handleScrollTo('contact')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white border border-[#E5E5E5] text-[#171717] text-sm font-semibold hover:border-[#7C3AED] hover:text-[#7C3AED] transition-all duration-200 shadow-xs hover:shadow-sm"
              >
                <span>Let's Connect</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </motion.div>

            {/* Micro Design Indicators */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.34 }}
              className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#666666] font-mono"
            >
              <div className="flex items-center gap-1.5">
                <Grid className="w-3.5 h-3.5 text-[#7C3AED]" />
                <span>8pt Grid Precision</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-[#7C3AED]" />
                <span>Auto Layout & Variants</span>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Streamlined Interactive 3D Workspace */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.16 }}
            className="lg:col-span-6 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[34rem]">
              {/* Soft theme-adaptive ambient aura (no harsh light box in dark mode) */}
              <div
                aria-hidden="true"
                className="hero-aura pointer-events-none absolute -inset-6 sm:-inset-8 rounded-[2rem] blur-2xl -z-10 transition-opacity duration-500"
              />

              {/* Single clean gallery frame wrapping the 3D scene */}
              <div className="bg-white border border-[#E5E5E5] rounded-2xl p-2.5 sm:p-3 shadow-sm">
                <HeroWorkspace3D />

                <div className="mt-2.5 px-1.5 pb-0.5 flex items-center justify-between gap-3 text-[11px] font-mono text-[#666666]">
                  <span className="inline-flex items-center gap-1.5 truncate">
                    <MousePointer className="w-3 h-3 text-[#7C3AED] shrink-0" />
                    <span className="text-[#171717] font-semibold">Frame 1080</span>
                    <span className="text-slate-300 dark:text-slate-600">·</span>
                    <span className="truncate">UI/UX & Creative Product Design</span>
                  </span>
                  <span className="text-[#7C3AED] shrink-0 hidden sm:inline">Interactive 3D</span>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
