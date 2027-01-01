import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  ArrowRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import { HERO_SLIDES } from '../data/mockData';
import { useApp } from '../context/AppContext';

const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const SLIDE_DURATION_MS = 7000;

export const HeroSection: React.FC = () => {
  const { t } = useApp();
  const [current, setCurrent] = useState(0);
  const heroRef = useRef<HTMLElement>(null);

  // Scroll-driven parallax
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const scrollY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const scrollScale = useTransform(scrollYProgress, [0, 1], [1, 1.07]);

  // Smooth cursor-driven depth parallax
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const parallaxX = useSpring(mouseX, { stiffness: 45, damping: 20 });
  const parallaxY = useSpring(mouseY, { stiffness: 45, damping: 20 });

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCurrent((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx * -22);
    mouseY.set(ny * -14);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const slide = HERO_SLIDES[current];
  const slideLocations = [t('heroLoc1'), t('heroLoc2'), t('heroLoc3')];
  const activeLocation = slideLocations[current] ?? slide.location;

  const prevSlide = () => setCurrent((p) => (p - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const nextSlide = () => setCurrent((p) => (p + 1) % HERO_SLIDES.length);

  return (
    <section
      id="hero"
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-[94vh] w-full overflow-hidden bg-[#032B22] pt-28 pb-36 sm:pt-32 sm:pb-44"
    >
      {/* Dynamic Camera-Drift + Cursor-Parallax Background */}
      <motion.div
        style={{ y: scrollY, scale: scrollScale }}
        className="absolute inset-0 will-change-transform"
      >
        <motion.div
          style={{ x: parallaxX, y: parallaxY }}
          className="absolute -inset-6 will-change-transform"
        >
          {HERO_SLIDES.map((s, idx) => {
            const isActive = idx === current;
            return (
              <motion.div
                key={s.id}
                aria-hidden={!isActive}
                initial={false}
                animate={
                  isActive
                    ? { opacity: 1, scale: 1.0, x: -16 }
                    : { opacity: 0, scale: 1.06, x: 20 }
                }
                transition={{
                  opacity: { duration: 1.0, ease: LUXURY_EASE },
                  scale: { duration: SLIDE_DURATION_MS / 1000, ease: 'easeOut' },
                  x: { duration: SLIDE_DURATION_MS / 1000, ease: 'linear' },
                }}
                style={{ zIndex: isActive ? 2 : 1 }}
                className="absolute inset-0 pointer-events-none"
              >
                <img
                  src={s.image}
                  alt={s.vehicleName}
                  loading="eager"
                  decoding="async"
                  fetchPriority={idx === 0 ? 'high' : 'auto'}
                  className="h-full w-full object-cover object-right sm:object-center lg:object-[72%_center]"
                />
              </motion.div>
            );
          })}
        </motion.div>
      </motion.div>

      {/* Moving Cinematic Golden Light Sweep */}
      <motion.div
        aria-hidden="true"
        initial={{ x: '-110%', opacity: 0 }}
        animate={{ x: '210%', opacity: [0, 0.22, 0] }}
        transition={{
          duration: 5.5,
          repeat: Infinity,
          repeatDelay: 2.5,
          ease: 'easeInOut',
        }}
        className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-[#D4AF37]/25 to-transparent blur-2xl"
      />

      {/* Sophisticated Dark Emerald Readability Scrims */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#032B22]/94 via-[#032B22]/60 to-[#032B22]/12" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#032B22] via-transparent to-[#032B22]/48" />

      {/* Gently Breathing Ambient Gold & Emerald Glows */}
      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0.35, 0.7, 0.35], scale: [1, 1.12, 1] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -left-24 top-1/3 h-80 w-80 rounded-full bg-[#D4AF37]/14 blur-3xl"
      />
      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0.2, 0.45, 0.2], x: [0, 28, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute bottom-10 right-1/4 h-72 w-72 rounded-full bg-[#10B981]/14 blur-3xl"
      />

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
              {t('heroEyebrow')}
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
                {t('heroTitleLine1')}
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-1">
              <motion.span
                initial={{ y: '112%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.85, delay: 0.3, ease: LUXURY_EASE }}
                className="block gold-shimmer-text sm:whitespace-nowrap"
              >
                {t('heroTitleLine2')}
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
            {t('heroSupport')}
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
              className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full bg-[#D4AF37] px-7 py-3.5 text-sm font-bold text-[#032B22] shadow-lg shadow-[#D4AF37]/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#F5C451]"
            >
              <span>{t('heroExplore')}</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>

            <a
              href="#services"
              className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37] bg-transparent px-7 py-3.5 text-sm font-semibold text-[#FAFAF7] transition-all duration-300 hover:bg-[#D4AF37]/14 hover:text-[#F5C451]"
            >
              {t('heroDiscover')}
            </a>
          </motion.div>

          {/* Subtle Dynamic Metadata Strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.68 }}
            className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#FAFAF7]/75"
          >
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-[#10B981]" />
              {t('secondarySlogan')}
            </span>
            <AnimatePresence mode="wait">
              <motion.span
                key={activeLocation}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.35 }}
                className="inline-flex items-center gap-1.5"
              >
                <MapPin className="h-3.5 w-3.5 text-[#D4AF37]" />
                {activeLocation}
              </motion.span>
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Bottom Controls: Animated Progress Indicators + Scroll-Down Cue */}
        <div className="mt-12 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {HERO_SLIDES.map((s, idx) => {
              const isActive = idx === current;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setCurrent(idx)}
                  aria-label={`View slide ${idx + 1}: ${s.label}`}
                  className={`relative h-1.5 overflow-hidden rounded-full transition-all duration-300 ${
                    isActive ? 'w-14 bg-white/25' : 'w-3 bg-white/30 hover:bg-white/55'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      key={`progress-${current}`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: SLIDE_DURATION_MS / 1000, ease: 'linear' }}
                      className="block h-full w-full origin-left rounded-full bg-[#D4AF37]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <a
            href="#search-panel"
            aria-label="Scroll to vehicle search"
            className="hidden sm:inline-flex flex-col items-center gap-1 text-[10px] font-medium uppercase tracking-[0.2em] text-[#FAFAF7]/65 transition hover:text-[#D4AF37]"
          >
            <span>{t('heroScroll')}</span>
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
