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
      className="relative min-h-[92vh] w-full overflow-hidden bg-[#080C0B] pt-20 pb-36 sm:pb-40"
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
          {/* Crisp Obsidian-Black Luxury Scrim — lets vehicle paint & highlights pop */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#070B0A]/90 via-[#070B0A]/52 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#070B0A]/95 via-transparent to-[#070B0A]/45" />
        </motion.div>
      </AnimatePresence>

      {/* Main Hero Content */}
      <div className="relative z-10 mx-auto flex min-h-[calc(92vh-14rem)] max-w-[1440px] flex-col justify-center px-4 sm:px-6 lg:px-10">
        <div className="max-w-2xl">
          <div>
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
              className="font-display text-4xl font-extrabold leading-[1.03] tracking-[-0.025em] sm:text-6xl lg:text-[72px]"
            >
              <span className="block overflow-hidden pb-1">
                <motion.span
                  initial={{ y: '110%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.78, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className="block text-[#FAFAF7]"
                >
                  Redefining Mobility.
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-1">
                <motion.span
                  initial={{ y: '110%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.82, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="block gold-shimmer-text"
                >
                  Driving Excellence.
                </motion.span>
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-xl text-base leading-relaxed text-[#FAFAF7]/85 sm:text-lg lg:text-[19px]"
            >
              Discover exceptional vehicles, trusted dealerships and intelligent automotive
              solutions — all in one seamless experience.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <a
                href="#featured"
                className="group inline-flex items-center gap-2 rounded-full bg-[#D4AF37] px-7 py-3.5 text-sm font-bold text-[#032B22] shadow-lg shadow-[#D4AF37]/20 transition-all hover:bg-[#F5C451] hover:-translate-y-0.5"
              >
                Explore Vehicles
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>

              <a
                href="#services"
                className="inline-flex items-center gap-2 rounded-full border border-[#FAFAF7]/35 bg-white/8 px-7 py-3.5 text-sm font-semibold text-[#FAFAF7] backdrop-blur-md transition-all hover:border-[#D4AF37] hover:bg-white/15 hover:text-[#F5C451]"
              >
                Discover AutoNexa
              </a>

              <button
                type="button"
                onClick={() => setDemoModalOpen(true)}
                className="inline-flex items-center gap-2.5 rounded-full px-3 py-3 text-sm font-medium text-white/90 transition-colors hover:text-[#F5C451]"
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
