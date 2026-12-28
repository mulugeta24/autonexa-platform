import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ChevronDown, ChevronLeft, ChevronRight, MapPin, ShieldCheck } from 'lucide-react';
import { HERO_SLIDES } from '../data/mockData';
import { useApp } from '../context/AppContext';

const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const HeroSection: React.FC = () => {
  const { t } = useApp();
  const [current, setCurrent] = useState(0);
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCurrent((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 8000);
    return () => window.clearInterval(timer);
  }, []);

  const slide = HERO_SLIDES[current];

  const prevSlide = () => setCurrent((p) => (p - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const nextSlide = () => setCurrent((p) => (p + 1) % HERO_SLIDES.length);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-[94vh] w-full overflow-hidden bg-[#032B22] pt-28 pb-36 sm:pt-32 sm:pb-44"
    >
      {/* Cinematic Parallax Background Carousel */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 will-change-transform"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.id}
            initial={{ opacity: 0.15, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.05, ease: LUXURY_EASE }}
            className="absolute inset-0"
          >
            <img
              src={slide.image}
              alt={slide.vehicleName}
              className="h-full w-full object-cover object-right animate-slow-zoom sm:object-center lg:object-[72%_center]"
            />
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* Sophisticated Dark Emerald + Obsidian Readability Scrims */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#032B22]/94 via-[#032B22]/64 to-[#032B22]/15" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#032B22] via-transparent to-[#032B22]/52" />
      {/* Subtle Golden Ambient Glow */}
      <div className="pointer-events-none absolute -left-24 top-1/3 h-80 w-80 rounded-full bg-[#D4AF37]/10 blur-3xl" />

      {/* Main Hero Content */}
      <div className="relative z-10 mx-auto flex min-h-[calc(94vh-16rem)] max-w-[1440px] flex-col justify-center px-4 sm:px-6 lg:px-10">
        <div className="max-w-3xl xl:max-w-4xl">
          {/* Introductory Label with Animated Golden Accent Line */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: LUXURY_EASE }}
            className="mb-6 flex items-center gap-3.5"
          >
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.75, delay: 0.1, ease: LUXURY_EASE }}
              className="h-[1.5px] w-10 origin-left bg-[#D4AF37]"
            />
            <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#D4AF37] sm:text-xs">
              THE NEXT GENERATION OF AUTOMOTIVE
            </span>
          </motion.div>

          {/* Two-Line Staggered Headline Reveal */}
          <h1 className="font-display text-[34px] font-extrabold leading-[1.08] tracking-[-0.025em] sm:text-5xl lg:text-[54px] xl:text-[62px]">
            <span className="block overflow-hidden pb-1">
              <motion.span
                initial={{ y: '112%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.16, ease: LUXURY_EASE }}
                className="block text-[#FAFAF7] sm:whitespace-nowrap"
              >
                Driven by Excellence.
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-1">
              <motion.span
                initial={{ y: '112%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.85, delay: 0.3, ease: LUXURY_EASE }}
                className="block text-[#D4AF37] sm:whitespace-nowrap"
              >
                Defined by Innovation.
              </motion.span>
            </span>
          </h1>

          {/* Supporting Description */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.44, ease: LUXURY_EASE }}
            className="mt-5 max-w-lg text-[15px] leading-relaxed text-[#FAFAF7]/88 sm:text-base lg:text-[17px]"
          >
            Experience a new standard in automotive discovery, trusted dealerships and seamless
            vehicle delivery. Discover a world where exceptional vehicles meet intelligent
            mobility solutions.
          </motion.p>

          {/* Primary & Secondary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.56, ease: LUXURY_EASE }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#featured"
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#D4AF37] px-7 py-3.5 text-sm font-bold text-[#032B22] shadow-lg shadow-[#D4AF37]/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#F5C451]"
            >
              <span>Explore Vehicles</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>

            <a
              href="#services"
              className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37] bg-transparent px-7 py-3.5 text-sm font-semibold text-[#FAFAF7] transition-all duration-300 hover:bg-[#D4AF37]/14 hover:text-[#F5C451]"
            >
              Discover More
            </a>
          </motion.div>

          {/* Subtle Metadata Strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.68 }}
            className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#FAFAF7]/70"
          >
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-[#10B981]" />
              {t('secondarySlogan')}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#D4AF37]" />
              {slide.location}
            </span>
          </motion.div>
        </div>

        {/* Bottom Controls: Carousel Indicators + Scroll-Down Cue */}
        <div className="mt-12 flex items-center justify-between">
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

          <a
            href="#search-panel"
            aria-label="Scroll to vehicle search"
            className="hidden sm:inline-flex flex-col items-center gap-1 text-[10px] font-medium uppercase tracking-[0.2em] text-[#FAFAF7]/60 transition hover:text-[#D4AF37]"
          >
            <span>Scroll</span>
            <motion.span
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ChevronDown className="h-4 w-4 text-[#D4AF37]" />
            </motion.span>
          </a>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous hero slide"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-[#032B22]/45 text-white backdrop-blur-sm transition hover:border-[#D4AF37] hover:text-[#D4AF37]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next hero slide"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-[#032B22]/45 text-white backdrop-blur-sm transition hover:border-[#D4AF37] hover:text-[#D4AF37]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
