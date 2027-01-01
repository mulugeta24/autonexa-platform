import React, { useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BadgeCheck,
  Car,
  ChevronLeft,
  ChevronRight,
  Fuel,
  Pause,
  Play,
  ShieldCheck,
  Sparkles,
  Truck,
  Zap,
} from 'lucide-react';
import { formatETB } from '../data/mockData';
import { VehicleCategory } from '../types';
import { useApp } from '../context/AppContext';

interface SmartTypeDef {
  id: VehicleCategory;
  labelKey: string;
  icon: React.ElementType;
  fallbackImage: string;
  accent: string;
}

const SMART_TYPES: SmartTypeDef[] = [
  { id: 'SUV', labelKey: 'catSUV', icon: ShieldCheck, fallbackImage: '/images/car-landcruiser.jpg', accent: 'from-[#065F46]/90 to-[#032B22]/95' },
  { id: 'Electric', labelKey: 'catElectric', icon: Zap, fallbackImage: '/images/car-byd-han.jpg', accent: 'from-[#057A55]/90 to-[#04241C]/95' },
  { id: 'Sedan', labelKey: 'catSedan', icon: Car, fallbackImage: '/images/car-mercedes-gle.jpg', accent: 'from-[#0F1F1B]/90 to-[#050A09]/95' },
  { id: 'Pickup', labelKey: 'catPickup', icon: Truck, fallbackImage: '/images/car-hilux.jpg', accent: 'from-[#1B2B26]/90 to-[#08100E]/95' },
  { id: 'Hybrid', labelKey: 'catHybrid', icon: Fuel, fallbackImage: '/images/car-lexus-rx.jpg', accent: 'from-[#064E3B]/90 to-[#031F18]/95' },
  { id: 'Luxury', labelKey: 'catLuxury', icon: BadgeCheck, fallbackImage: '/images/hero-suv.jpg', accent: 'from-[#2A2210]/85 to-[#0A0C0B]/95' },
  { id: 'Hatchback', labelKey: 'catHatchback', icon: Car, fallbackImage: '/images/hero-ev.jpg', accent: 'from-[#0A2520]/90 to-[#04100E]/95' },
  { id: 'Coupe', labelKey: 'catCoupe', icon: BadgeCheck, fallbackImage: '/images/car-mercedes-gle.jpg', accent: 'from-[#1C1A17]/90 to-[#090908]/95' },
  { id: 'Convertible', labelKey: 'catConvertible', icon: BadgeCheck, fallbackImage: '/images/car-byd-han.jpg', accent: 'from-[#0C2B23]/90 to-[#04110E]/95' },
  { id: 'Van', labelKey: 'catVan', icon: Truck, fallbackImage: '/images/car-landcruiser.jpg', accent: 'from-[#162621]/90 to-[#070E0C]/95' },
  { id: 'Truck', labelKey: 'catTruck', icon: Truck, fallbackImage: '/images/car-hilux.jpg', accent: 'from-[#1D2421]/90 to-[#070908]/95' },
  { id: 'Commercial', labelKey: 'catCommercial', icon: Truck, fallbackImage: '/images/car-hilux.jpg', accent: 'from-[#0B1F19]/90 to-[#040A08]/95' },
];

export const SmartCarTypeScroller: React.FC = () => {
  const { lang, t, vehicles, searchFilters, setSearchFilters, notify } = useApp();
  const [autoPlay, setAutoPlay] = useState(true);
  const [manualOffset, setManualOffset] = useState(0);
  const viewportRef = useRef<HTMLDivElement>(null);

  const enrichedTypes = useMemo(() => {
    return SMART_TYPES.map((def) => {
      const matches = vehicles.filter((v) => v.category.includes(def.id));
      const minPrice =
        matches.length > 0 ? Math.min(...matches.map((m) => m.priceETB)) : null;
      const previewImg = matches[0]?.image ?? def.fallbackImage;
      return {
        ...def,
        count: matches.length,
        minPrice,
        previewImg,
      };
    });
  }, [vehicles]);

  const handleSelectType = (type: SmartTypeDef) => {
    setSearchFilters((prev) => ({
      ...prev,
      category: type.id,
      query: '',
    }));
    notify(
      lang === 'am'
        ? `የተመረጠ ምድብ፡ ${t(type.labelKey)}`
        : `Filtered catalog to ${t(type.labelKey)}`,
      'info'
    );
    document.getElementById('featured')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleNudge = (dir: -1 | 1) => {
    setAutoPlay(false);
    setManualOffset((prev) => {
      const next = prev + dir * 280;
      const maxShift = enrichedTypes.length * 240;
      if (next < 0) return maxShift - 280;
      if (next >= maxShift) return 0;
      return next;
    });
  };

  // Duplicate list for seamless continuous conveyor loop when autoPlay is enabled
  const loopItems = [...enrichedTypes, ...enrichedTypes];

  return (
    <section
      id="smart-car-types"
      className="relative overflow-hidden py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Section Header + Motion Controls */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-[#057A55] dark:text-[#E2B857]">
              <Sparkles className="h-3.5 w-3.5 text-[#D4AF37]" />
              {t('smartTypesEyebrow')}
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0A1613] sm:text-3xl dark:text-white">
              {t('smartTypesTitle')}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleNudge(-1)}
              aria-label="Scroll car types left"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#0A1613]/12 bg-white text-[#0A1613] transition hover:border-[#D4AF37] hover:bg-[#0A1613] hover:text-[#F6CF70] dark:border-white/15 dark:bg-[#0F1614] dark:text-white"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => {
                setAutoPlay((p) => !p);
                setManualOffset(0);
              }}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#0A1613]/12 bg-white px-3.5 text-xs font-semibold text-[#0A1613] transition hover:border-[#D4AF37] dark:border-white/15 dark:bg-[#0F1614] dark:text-[#F6CF70]"
            >
              {autoPlay ? (
                <>
                  <Pause className="h-3.5 w-3.5 text-[#D4AF37]" />
                  {t('smartTypesPause')}
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5 text-[#10B981]" />
                  {t('smartTypesPlay')}
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => handleNudge(1)}
              aria-label="Scroll car types right"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#0A1613]/12 bg-white text-[#0A1613] transition hover:border-[#D4AF37] hover:bg-[#0A1613] hover:text-[#F6CF70] dark:border-white/15 dark:bg-[#0F1614] dark:text-white"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Edge Fade Masks + Moving Conveyor Viewport */}
      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#FAFAF7] to-transparent sm:w-24 dark:from-[#07110E]" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#FAFAF7] to-transparent sm:w-24 dark:from-[#07110E]" />

        <div
          ref={viewportRef}
          className="smart-marquee-viewport overflow-hidden py-2"
        >
          <div
            className={`smart-marquee-track ${!autoPlay ? 'smart-marquee-paused' : ''}`}
            style={
              !autoPlay
                ? {
                    animation: 'none',
                    transform: `translateX(-${manualOffset}px)`,
                    transition: 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)',
                  }
                : undefined
            }
          >
            {loopItems.map((item, idx) => {
              const Icon = item.icon;
              const isSelected = searchFilters.category === item.id;

              return (
                <motion.button
                  key={`${item.id}-${idx}`}
                  type="button"
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.22 }}
                  onClick={() => handleSelectType(item)}
                  className={`group relative mx-2.5 h-44 w-64 shrink-0 overflow-hidden rounded-2xl border text-left shadow-sm transition-all sm:h-48 sm:w-72 ${
                    isSelected
                      ? 'border-[#D4AF37] ring-2 ring-[#D4AF37]/40'
                      : 'border-[#0A1613]/10 hover:border-[#D4AF37]/80 dark:border-white/10'
                  }`}
                >
                  {/* Background Vehicle Photo */}
                  <img
                    src={item.previewImg}
                    alt={t(item.labelKey)}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  {/* Subtle Dark Emerald Scrim */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-t ${item.accent} opacity-85 transition-opacity group-hover:opacity-75`}
                  />

                  {/* Top Row: Icon + Live Count */}
                  <div className="absolute inset-x-0 top-0 flex items-center justify-between p-4">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/12 text-[#F6CF70] backdrop-blur-md ring-1 ring-white/20">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="rounded-full bg-black/35 px-2.5 py-1 text-[10.5px] font-bold text-white backdrop-blur-md tabular-nums">
                      {item.count} {t('sampleListings')}
                    </span>
                  </div>

                  {/* Bottom Row: Label + Starting Price + Arrow */}
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4">
                    <div>
                      <p className="font-display text-lg font-bold leading-tight text-white">
                        {t(item.labelKey)}
                      </p>
                      <p className="mt-0.5 text-[11px] font-medium text-[#F6CF70] tabular-nums">
                        {item.minPrice
                          ? `${t('smartTypesFrom')} ${formatETB(item.minPrice, lang)}`
                          : t('smartTypesExplore')}
                      </p>
                    </div>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#D4AF37] text-[#032B22] transition-transform duration-300 group-hover:translate-x-1">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
