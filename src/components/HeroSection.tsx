import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, MapPin, Play, ShieldCheck, Sparkles } from 'lucide-react';
import { HERO_SLIDES } from '../data/mockData';
import { useApp } from '../context/AppContext';

export const HeroSection: React.FC = () => {
  const { t, setDemoModalOpen } = useApp();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCurrent((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 7500);
    return () => window.clearInterval(timer);
  }, []);

  const slide = HERO_SLIDES[current];

  const prevSlide = () => setCurrent((p) => (p - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const nextSlide = () => setCurrent((p) => (p + 1) % HERO_SLIDES.length);

  return (
    <section
      id="hero"
      className="relative min-h-[92vh] w-full overflow-hidden bg-[#032B22] pt-20 pb-36 sm:pb-40"
    >
      {/* Background Cinematic Carousel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={slide.id}
          initial={{ opacity: 0.15 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: 'easeInOut' }}
          className="absolute inset-0"
        >
          <img
            src={slide.image}
            alt={slide.vehicleName}
            className="h-full w-full object-cover object-center animate-slow-zoom"
          />
          {/* Refined Editorial Emerald Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#032B22]/94 via-[#032B22]/68 to-[#032B22]/22" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#032B22] via-transparent to-[#032B22]/45" />
        </motion.div>
      </AnimatePresence>

      {/* Main Hero Content */}
      <div className="relative z-10 mx-auto flex min-h-[calc(92vh-14rem)] max-w-[1440px] flex-col justify-center px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7 xl:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-[#032B22]/65 px-4 py-1.5 backdrop-blur-md"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#F5C451]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F5C451]">
                {slide.label}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08 }}
              className="font-display text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-[68px]"
            >
              Find It. Drive It.{' '}
              <span className="gold-shimmer-text block sm:inline">Own It.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16 }}
              className="mt-5 max-w-xl text-base leading-relaxed text-white/82 sm:text-lg"
            >
              {t('heroSupport')}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24 }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#featured"
                className="group inline-flex items-center gap-2 rounded-full bg-[#D4AF37] px-6 py-3.5 text-sm font-bold text-[#032B22] shadow-lg shadow-[#D4AF37]/20 transition-all hover:bg-[#F5C451] hover:-translate-y-0.5"
              >
                {t('heroExplore')}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>

              <a
                href="#sell-cta"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all hover:border-[#D4AF37] hover:bg-white/16"
              >
                {t('heroSell')}
              </a>

              <button
                type="button"
                onClick={() => setDemoModalOpen(true)}
                className="inline-flex items-center gap-2.5 rounded-full px-4 py-3 text-sm font-medium text-white/90 transition-colors hover:text-[#F5C451]"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D4AF37]/60 bg-[#032B22]/70 text-[#F5C451]">
                  <Play className="h-3.5 w-3.5 fill-current ml-0.5" />
                </span>
                {t('heroDemo')}
              </button>
            </motion.div>

            {/* Secondary tagline + trust note */}
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-white/65">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-[#10B981]" />
                {t('secondarySlogan')}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#D4AF37]" />
                {slide.location}
              </span>
              <span className="rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 text-[10.5px] uppercase tracking-wider text-white/80">
                Buy · Sell · Deliver Nationwide
              </span>
            </div>
          </div>

          {/* Right Floating Spec Card */}
          <div className="hidden lg:flex lg:col-span-5 xl:col-span-6 justify-end">
            <AnimatePresence mode="wait">
              <motion.div
                key={slide.id}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.45 }}
                className="w-80 rounded-2xl border border-[#D4AF37]/25 bg-[#032B22]/75 p-5 backdrop-blur-xl shadow-2xl"
              >
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <span className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#F5C451]">
                    Recommended Spotlight
                  </span>
                  <span className="text-[11px] text-white/55 tabular-nums">
                    0{current + 1} / 0{HERO_SLIDES.length}
                  </span>
                </div>
                <p className="mt-3 font-display text-lg font-semibold leading-snug text-white">
                  {slide.vehicleName}
                </p>
                <div className="mt-4 grid grid-cols-3 gap-2">
                  {slide.specs.map((spec) => (
                    <div key={spec.label} className="rounded-xl bg-white/6 p-2.5">
                      <p className="text-[10px] text-white/55">{spec.label}</p>
                      <p className="mt-1 text-xs font-bold text-[#F5C451] tabular-nums">{spec.value}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Carousel Controls */}
        <div className="mt-10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {HERO_SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setCurrent(idx)}
                aria-label={`View slide ${idx + 1}: ${s.label}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === current ? 'w-10 bg-[#D4AF37]' : 'w-3 bg-white/30 hover:bg-white/55'
                }`}
              />
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous hero slide"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-[#032B22]/50 text-white backdrop-blur-sm transition hover:border-[#D4AF37] hover:text-[#F5C451]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next hero slide"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-[#032B22]/50 text-white backdrop-blur-sm transition hover:border-[#D4AF37] hover:text-[#F5C451]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
