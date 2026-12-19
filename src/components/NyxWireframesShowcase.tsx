import React, { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X, ShoppingBag } from 'lucide-react';
import type { ProjectGalleryItem } from '../data/projects';

export type NyxFlowGroup = 'all' | 'auth' | 'discovery' | 'checkout' | 'retention';

export interface NyxScreenItem extends ProjectGalleryItem {
  step: string;
  flow: Exclude<NyxFlowGroup, 'all'>;
}

const FLOW_TABS: Array<{ id: NyxFlowGroup; label: string }> = [
  { id: 'all', label: 'All Screens' },
  { id: 'auth', label: 'Auth & OTP' },
  { id: 'discovery', label: 'Discovery' },
  { id: 'checkout', label: 'Cart & Checkout' },
  { id: 'retention', label: 'Wishlist & Alerts' },
];

export const NYX_SCREENS: NyxScreenItem[] = [
  {
    step: '01',
    flow: 'auth',
    src: '/assets/aistudio/Screenshot_2026-12-19_190622_57c21ea4.png',
    title: 'Splash Screen',
    caption: 'Warm editorial brand entry with Create Account and Existing User CTAs.',
  },
  {
    step: '02',
    flow: 'auth',
    src: '/assets/aistudio/Screenshot_2026-12-19_190903_0f6966c9.png',
    title: 'Create Account',
    caption: 'Onboarding form with name, IND phone input, password toggle, Google & Apple sign-up.',
  },
  {
    step: '03',
    flow: 'auth',
    src: '/assets/aistudio/Screenshot_2026-12-19_190659_a76b8f8e.png',
    title: 'Sign In',
    caption: 'Welcome back screen with Remember Me, Forgot Password, and social login.',
  },
  {
    step: '04',
    flow: 'auth',
    src: '/assets/aistudio/Screenshot_2026-12-19_191312_a22ae9e2.png',
    title: 'OTP – Mobile',
    caption: '6-digit verification state with inline validation error and resend action.',
  },
  {
    step: '05',
    flow: 'auth',
    src: '/assets/aistudio/Screenshot_2026-12-19_191331_d242b55a.png',
    title: 'OTP – Apple ID',
    caption: 'Email/iCloud 6-digit verification flow for Apple sign-in users.',
  },
  {
    step: '06',
    flow: 'auth',
    src: '/assets/aistudio/Screenshot_2026-12-19_191436_1b983838.png',
    title: 'Login Successful',
    caption: 'Clear confirmation feedback leading directly into the shopping home feed.',
  },
  {
    step: '07',
    flow: 'discovery',
    src: '/assets/aistudio/Screenshot_2026-12-19_190920_acbb730e.png',
    title: 'Home Feed',
    caption: '50% off banner, Recently Viewed, order status pills (To Pay, To Receive, To Review), and video stories.',
  },
  {
    step: '08',
    flow: 'discovery',
    src: '/assets/aistudio/Screenshot_2026-12-19_191209_92591d24.png',
    title: 'Search',
    caption: 'Search history chips, beauty recommendations, and visual Discover grid.',
  },
  {
    step: '09',
    flow: 'discovery',
    src: '/assets/aistudio/Screenshot_2026-12-19_190948_4c563910.png',
    title: 'Flash Sale Listing',
    caption: 'Countdown timer, discount filter tabs (10%–50%), Radiant Glow banner, and product cards.',
  },
  {
    step: '10',
    flow: 'discovery',
    src: '/assets/aistudio/Screenshot_2026-12-19_191045_fbe0386f.png',
    title: 'Product Detail',
    caption: 'Swiss Beauty Pure Matte Lipstick with carousel, ratings, interactive shade swatches, and Buy Now bar.',
  },
  {
    step: '11',
    flow: 'checkout',
    src: '/assets/aistudio/Screenshot_2026-12-19_191105_5472ada0.png',
    title: 'Your Cart (3 Items)',
    caption: 'Shipping address block, quantity/shade selectors, delete actions, and $66.00 total.',
  },
  {
    step: '12',
    flow: 'checkout',
    src: '/assets/aistudio/Screenshot_2026-12-19_191415_5dd5fa38.png',
    title: 'Your Cart (Updated)',
    caption: 'Alternate cart state illustrating item removal and dynamic list spacing.',
  },
  {
    step: '13',
    flow: 'checkout',
    src: '/assets/aistudio/Screenshot_2026-12-19_191137_8d7691dd.png',
    title: 'Checkout',
    caption: 'Contact info, vouchers, Standard/Express shipping, and GPay / Visa / Mastercard / Apple Pay / PayPal.',
  },
  {
    step: '14',
    flow: 'checkout',
    src: '/assets/aistudio/Screenshot_2026-12-19_191152_b87cf0ce.png',
    title: 'Order Confirmation',
    caption: 'Transaction receipt with ID, Google Pay card summary, barcode, PAID badge, and Back to Home.',
  },
  {
    step: '15',
    flow: 'retention',
    src: '/assets/aistudio/Screenshot_2026-12-19_191227_d850f779.png',
    title: 'Wishlist',
    caption: '11 saved cosmetics with discount tags, ratings, and 1-tap Move to Cart actions.',
  },
  {
    step: '16',
    flow: 'retention',
    src: '/assets/aistudio/Screenshot_2026-12-19_191247_656374f2.png',
    title: 'Notifications',
    caption: 'Categorized beauty alerts including new launches, offers, restocks, cart reminders, and rewards.',
  },
];

export const NyxWireframesShowcase: React.FC = () => {
  const [activeFlow, setActiveFlow] = useState<NyxFlowGroup>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleScreens = useMemo(
    () => (activeFlow === 'all' ? NYX_SCREENS : NYX_SCREENS.filter((s) => s.flow === activeFlow)),
    [activeFlow]
  );

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        e.stopPropagation();
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleScreens.length
        );
      } else if (e.key === 'ArrowLeft') {
        e.stopPropagation();
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + visibleScreens.length) % visibleScreens.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown, true);
    return () => window.removeEventListener('keydown', handleKeyDown, true);
  }, [lightboxIndex, visibleScreens.length]);

  const activeLightboxScreen = lightboxIndex !== null ? visibleScreens[lightboxIndex] : null;

  return (
    <div className="preserve-light-mockup w-full bg-slate-900 rounded-2xl md:rounded-3xl p-4 sm:p-6 md:p-8 text-white border border-slate-800 shadow-xl overflow-hidden space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-slate-800">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-teal-500/20 text-teal-300 border border-teal-500/30 uppercase tracking-wide">
              <ShoppingBag className="w-3 h-3" />
              Figma Mobile Flow
            </span>
            <span className="text-xs font-mono text-slate-400">
              {NYX_SCREENS.length} Screens · Click any screen to inspect
            </span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
            NYX Cosmetics — Complete Wireframe & UI Flow
          </h3>
        </div>

        {/* Flow Filter Tabs */}
        <div className="flex flex-wrap items-center gap-1.5">
          {FLOW_TABS.map((tab) => {
            const count =
              tab.id === 'all'
                ? NYX_SCREENS.length
                : NYX_SCREENS.filter((s) => s.flow === tab.id).length;
            const isActive = activeFlow === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveFlow(tab.id);
                  setLightboxIndex(null);
                }}
                className={`px-3 py-1.5 rounded-lg text-[11px] font-medium transition-all border ${
                  isActive
                    ? 'bg-teal-600 border-teal-500 text-white shadow-sm'
                    : 'bg-slate-800/80 border-slate-700 text-slate-300 hover:text-white hover:border-slate-500'
                }`}
              >
                {tab.label} <span className="opacity-70 font-mono">({count})</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Screens Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {visibleScreens.map((screen, idx) => (
          <button
            key={screen.src}
            type="button"
            onClick={() => setLightboxIndex(idx)}
            className="group text-left bg-slate-800/70 border border-slate-700/80 hover:border-teal-400/70 rounded-2xl p-2.5 transition-all duration-200 flex flex-col gap-2.5 focus:outline-none focus:ring-2 focus:ring-teal-400"
          >
            {/* Full Uncropped Portrait Screen Frame */}
            <div className="relative w-full aspect-[9/19] rounded-xl overflow-hidden bg-[#EFECE6] border border-slate-700">
              <img
                src={screen.src}
                alt={`NYX ${screen.title} screen`}
                loading="lazy"
                className="w-full h-full object-contain object-top bg-[#EFECE6] group-hover:scale-[1.03] transition-transform duration-300"
              />
              <span className="absolute top-2 left-2 px-1.5 py-0.5 rounded bg-slate-900/85 text-teal-300 text-[10px] font-mono font-bold">
                {screen.step}
              </span>
              <span className="absolute bottom-2 right-2 p-1.5 rounded-lg bg-slate-900/80 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                <Maximize2 className="w-3.5 h-3.5" />
              </span>
            </div>

            {/* Label */}
            <div className="px-0.5 space-y-0.5">
              <div className="text-xs font-bold text-white group-hover:text-teal-300 transition-colors truncate">
                {screen.title}
              </div>
              <p className="text-[10.5px] text-slate-400 line-clamp-2 leading-snug">
                {screen.caption}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Fullscreen Lightbox */}
      {activeLightboxScreen && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 flex flex-col items-center justify-center p-4 sm:p-6"
          onClick={() => setLightboxIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`NYX ${activeLightboxScreen.title} preview`}
        >
          <div
            className="relative w-full max-w-4xl flex flex-col items-center gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar */}
            <div className="w-full flex items-center justify-between gap-3 text-white">
              <div className="min-w-0">
                <span className="text-[11px] font-mono text-teal-300 uppercase tracking-wider block">
                  Screen {activeLightboxScreen.step} · {lightboxIndex + 1} / {visibleScreens.length}
                </span>
                <h4 className="text-base sm:text-lg font-bold truncate">
                  {activeLightboxScreen.title}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close screen preview"
                className="p-2 rounded-full bg-slate-800 border border-slate-700 text-white hover:bg-teal-600 transition-colors shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Image with Prev/Next */}
            <div className="relative flex items-center justify-center w-full gap-3 sm:gap-6">
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((lightboxIndex - 1 + visibleScreens.length) % visibleScreens.length)
                }
                aria-label="Previous screen"
                className="p-2.5 rounded-full bg-slate-800/90 border border-slate-700 text-white hover:bg-teal-600 transition-colors shrink-0"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <div className="h-[68vh] sm:h-[74vh] max-w-[380px] w-full rounded-2xl overflow-hidden bg-[#EFECE6] border border-slate-700 shadow-2xl flex items-center justify-center p-1">
                <img
                  src={activeLightboxScreen.src}
                  alt={`NYX ${activeLightboxScreen.title}`}
                  className="max-h-full max-w-full object-contain rounded-xl"
                />
              </div>

              <button
                type="button"
                onClick={() => setLightboxIndex((lightboxIndex + 1) % visibleScreens.length)}
                aria-label="Next screen"
                className="p-2.5 rounded-full bg-slate-800/90 border border-slate-700 text-white hover:bg-teal-600 transition-colors shrink-0"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 text-center max-w-lg">
              {activeLightboxScreen.caption}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
