import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BadgeCheck,
  Calendar,
  Car,
  Fuel,
  Gauge,
  Heart,
  MapPin,
  Plus,
  Scale,
  Settings2,
  ShieldCheck,
  Truck,
  Zap,
} from 'lucide-react';
import { formatETB } from '../data/mockData';
import { VehicleCategory } from '../types';
import { useApp } from '../context/AppContext';

const CATEGORY_META: { id: VehicleCategory; labelKey: string; icon: React.ElementType }[] = [
  { id: 'All', labelKey: 'catAll', icon: Car },
  { id: 'SUV', labelKey: 'catSUV', icon: ShieldCheck },
  { id: 'Sedan', labelKey: 'catSedan', icon: Car },
  { id: 'Hatchback', labelKey: 'catHatchback', icon: Car },
  { id: 'Coupe', labelKey: 'catCoupe', icon: BadgeCheck },
  { id: 'Convertible', labelKey: 'catConvertible', icon: BadgeCheck },
  { id: 'Pickup', labelKey: 'catPickup', icon: Truck },
  { id: 'Van', labelKey: 'catVan', icon: Truck },
  { id: 'Truck', labelKey: 'catTruck', icon: Truck },
  { id: 'Electric', labelKey: 'catElectric', icon: Zap },
  { id: 'Hybrid', labelKey: 'catHybrid', icon: Fuel },
  { id: 'Luxury', labelKey: 'catLuxury', icon: BadgeCheck },
  { id: 'Commercial', labelKey: 'catCommercial', icon: Truck },
];

export const FeaturedVehicles: React.FC = () => {
  const {
    lang,
    t,
    vehicles,
    favorites,
    toggleFavorite,
    compareIds,
    toggleCompare,
    searchFilters,
    setSearchFilters,
  } = useApp();

  const selectedCategory = (searchFilters.category as VehicleCategory) || 'All';
  const setSelectedCategory = (cat: VehicleCategory) =>
    setSearchFilters((prev) => ({ ...prev, category: cat }));
  const [sortBy, setSortBy] = useState<'featured' | 'newest' | 'price-asc' | 'price-desc'>('featured');

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: vehicles.length };
    CATEGORY_META.forEach((c) => {
      if (c.id !== 'All') {
        counts[c.id] = vehicles.filter((v) => v.category.includes(c.id)).length;
      }
    });
    return counts;
  }, [vehicles]);

  const filteredVehicles = useMemo(() => {
    const list = vehicles.filter((v) => {
      const catMatch = selectedCategory === 'All' || v.category.includes(selectedCategory);
      const brandMatch = searchFilters.brand === 'All Brands' || v.brand === searchFilters.brand;
      const fuelMatch = searchFilters.fuelType === 'All Fuel' || v.fuelType === searchFilters.fuelType;
      const locMatch =
        searchFilters.location === 'All Locations' ||
        v.location.toLowerCase().includes(searchFilters.location.toLowerCase().split(' · ')[0]);
      const q = searchFilters.query.trim().toLowerCase();
      const queryMatch =
        !q ||
        v.name.toLowerCase().includes(q) ||
        v.brand.toLowerCase().includes(q) ||
        v.location.toLowerCase().includes(q) ||
        v.fuelType.toLowerCase().includes(q);
      return catMatch && brandMatch && fuelMatch && locMatch && queryMatch;
    });

    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.priceETB - b.priceETB);
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.priceETB - a.priceETB);
    if (sortBy === 'newest') return [...list].sort((a, b) => b.year - a.year);
    return list;
  }, [vehicles, selectedCategory, searchFilters, sortBy]);

  return (
    <section
      id="featured"
      className="relative bg-[#F5F7F6] py-24 sm:py-28 dark:bg-[#080C0B]"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Header Row */}
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-[#057A55] dark:text-[#E2B857]">
              <span className="h-[1.5px] w-6 bg-[#D4AF37]" />
              {t('featuredEyebrow')}
            </span>
            <h2 className="mt-2.5 font-display text-3xl font-bold tracking-tight text-[#0A1613] sm:text-4xl dark:text-white">
              {t('featuredTitle')}
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#5B6663] sm:text-base dark:text-white/65">
              {t('featuredSubtitle')}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              aria-label="Sort featured vehicles"
              className="h-10 rounded-full border border-[#0A1613]/12 bg-white px-4 text-xs font-semibold text-[#0A1613] outline-none focus:border-[#057A55] dark:border-white/15 dark:bg-[#0F1614] dark:text-white"
            >
              <option value="featured">{t('sortRecommended')}</option>
              <option value="newest">{t('sortNewest')}</option>
              <option value="price-asc">{t('sortPriceAsc')}</option>
              <option value="price-desc">{t('sortPriceDesc')}</option>
            </select>
            <Link
              to="/marketplace"
              className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#0A1613] px-5 text-xs font-semibold text-[#F6CF70] transition hover:bg-[#057A55] hover:text-white dark:bg-[#E2B857] dark:text-[#0A1613]"
            >
              {t('fullCatalog')}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Rich Category Tabs with Live Vehicle Counts */}
        <div className="mb-10 flex gap-2.5 overflow-x-auto pb-2">
          {CATEGORY_META.map((cat) => {
            const Icon = cat.icon;
            const active = selectedCategory === cat.id;
            const count = categoryCounts[cat.id] ?? 0;

            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`group inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold transition-all duration-200 ${
                  active
                    ? 'bg-[#0A1613] text-[#F6CF70] shadow-md dark:bg-[#E2B857] dark:text-[#0A1613]'
                    : 'border border-[#0A1613]/10 bg-white text-[#5B6663] hover:border-[#D4AF37] hover:text-[#0A1613] dark:border-white/10 dark:bg-[#0F1614] dark:text-white/75 dark:hover:text-white'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{t(cat.labelKey)}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold tabular-nums ${
                    active
                      ? 'bg-white/15 text-[#F6CF70] dark:bg-black/15 dark:text-[#0A1613]'
                      : 'bg-[#F2F4F3] text-[#5B6663] dark:bg-white/10 dark:text-white/60'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Empty State */}
        {filteredVehicles.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-[#0A1613]/15 bg-white p-14 text-center dark:border-white/15 dark:bg-[#0F1614]">
            <p className="font-display text-xl font-bold text-[#0A1613] dark:text-white">
              {t('noMatchTitle')}
            </p>
            <p className="mt-2 text-sm text-[#5B6663] dark:text-white/60">
              {t('noMatchDesc')}
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSearchFilters({
                  query: '',
                  brand: 'All Brands',
                  location: 'All Locations',
                  fuelType: 'All Fuel',
                  transmission: 'All',
                  maxPrice: null,
                  category: 'All',
                });
              }}
              className="mt-5 rounded-full bg-[#057A55] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#032B22]"
            >
              {t('showAllBtn')}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredVehicles.map((vehicle, idx) => {
              const isFav = favorites.includes(vehicle.id);
              const isCompared = compareIds.includes(vehicle.id);

              return (
                <motion.article
                  key={vehicle.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.35, delay: (idx % 4) * 0.04 }}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[#0A1613]/8 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#D4AF37]/60 hover:shadow-[0_22px_50px_rgba(10,22,19,0.09)] dark:border-white/10 dark:bg-[#0F1614]"
                >
                  {/* Image Header */}
                  <Link
                    to={`/vehicle/${vehicle.id}`}
                    className="relative block aspect-[16/10.5] overflow-hidden bg-[#0A1613]"
                  >
                    <img
                      src={vehicle.image}
                      alt={vehicle.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />

                    {/* Top Left Category/Condition Pill */}
                    <div className="absolute left-3 top-3 flex gap-1.5">
                      {vehicle.listingStatus === 'Sold' ? (
                        <span className="rounded-full bg-[#DC2626] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-white shadow">
                          SOLD
                        </span>
                      ) : (
                        <span className="rounded-full bg-[#0A1613]/80 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-[#F6CF70] backdrop-blur-md">
                          {vehicle.condition}
                        </span>
                      )}
                      {vehicle.isUserSubmitted && vehicle.listingStatus !== 'Sold' && (
                        <span className="rounded-full bg-[#D4AF37] px-2 py-1 text-[10px] font-bold uppercase text-[#032B22]">
                          New
                        </span>
                      )}
                      {vehicle.fuelType === 'Electric' && (
                        <span className="rounded-full bg-[#10B981] px-2 py-1 text-[10px] font-bold uppercase text-white">
                          EV
                        </span>
                      )}
                    </div>

                    {/* Bottom Left Verified Score */}
                    <div className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[10.5px] font-semibold text-[#0A1613]">
                      <ShieldCheck className="h-3.5 w-3.5 text-[#10B981]" />
                      <span className="tabular-nums">{vehicle.inspectionScore}/100</span>
                    </div>
                  </Link>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center justify-between gap-2 text-[11px] font-medium text-[#5B6663] dark:text-white/55">
                      <span className="uppercase tracking-wider">{vehicle.category[0]} · {vehicle.brand}</span>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => toggleFavorite(vehicle.id, vehicle.name)}
                          aria-label={`Save ${vehicle.name}`}
                          className={`flex h-7 w-7 items-center justify-center rounded-full border transition ${
                            isFav
                              ? 'border-[#DC2626] bg-[#DC2626] text-white'
                              : 'border-[#0A1613]/10 text-[#5B6663] hover:border-[#DC2626] hover:text-[#DC2626] dark:border-white/15 dark:text-white/60'
                          }`}
                        >
                          <Heart className={`h-3.5 w-3.5 ${isFav ? 'fill-current' : ''}`} />
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleCompare(vehicle.id, vehicle.name)}
                          aria-label={`Compare ${vehicle.name}`}
                          className={`flex h-7 w-7 items-center justify-center rounded-full border transition ${
                            isCompared
                              ? 'border-[#D4AF37] bg-[#D4AF37] text-[#0A1613]'
                              : 'border-[#0A1613]/10 text-[#5B6663] hover:border-[#D4AF37] hover:text-[#0A1613] dark:border-white/15 dark:text-white/60'
                          }`}
                        >
                          <Scale className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>

                    <Link
                      to={`/vehicle/${vehicle.id}`}
                      className="mt-1.5 font-display text-[17px] font-bold leading-snug text-[#0A1613] transition hover:text-[#057A55] dark:text-white dark:hover:text-[#F6CF70]"
                    >
                      {vehicle.name}
                    </Link>

                    <p className="mt-1 inline-flex items-center gap-1 text-xs text-[#5B6663] dark:text-white/60">
                      <MapPin className="h-3.5 w-3.5 text-[#D4AF37]" />
                      {vehicle.location}
                    </p>

                    {/* Key Specs Strip */}
                    <div className="mt-4 grid grid-cols-2 gap-y-2 border-y border-[#0A1613]/8 py-3 text-xs text-[#0A1613]/80 dark:border-white/10 dark:text-white/75">
                      <span className="inline-flex items-center gap-1.5 tabular-nums">
                        <Calendar className="h-3.5 w-3.5 text-[#5B6663]" /> {vehicle.year}
                      </span>
                      <span className="inline-flex items-center gap-1.5 tabular-nums">
                        <Gauge className="h-3.5 w-3.5 text-[#5B6663]" /> {vehicle.mileageKm.toLocaleString()} {t('kmUnit')}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Fuel className="h-3.5 w-3.5 text-[#5B6663]" /> {vehicle.fuelType}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Settings2 className="h-3.5 w-3.5 text-[#5B6663]" /> {vehicle.transmission}
                      </span>
                    </div>

                    {/* Price & View Action */}
                    <div className="mt-auto flex items-end justify-between gap-2 pt-4">
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-wider text-[#5B6663] dark:text-white/50">
                          {vehicle.deliveryAvailable ? t('deliveryReady') : t('showroomOnly')}
                        </p>
                        <p className="font-display text-lg font-bold text-[#0A1613] tabular-nums dark:text-[#F6CF70]">
                          {formatETB(vehicle.priceETB, lang)}
                        </p>
                      </div>
                      <Link
                        to={`/vehicle/${vehicle.id}`}
                        className="inline-flex items-center gap-1 rounded-xl bg-[#0A1613] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#057A55] dark:bg-[#E2B857] dark:text-[#0A1613] dark:hover:bg-[#F6CF70]"
                      >
                        {t('detailsBtn')}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}

        {/* Bottom Sell / Explore Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 rounded-2xl border border-[#0A1613]/8 bg-white px-6 py-5 sm:flex-row dark:border-white/10 dark:bg-[#0F1614]">
          <div>
            <p className="font-display text-base font-bold text-[#0A1613] dark:text-white">
              {t('bottomBarTitle')}
            </p>
            <p className="text-xs text-[#5B6663] dark:text-white/60">
              {t('bottomBarDesc')}
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <Link
              to="/sell"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#D4AF37] px-5 py-2.5 text-xs font-bold text-[#0A1613] transition hover:bg-[#F6CF70]"
            >
              <Plus className="h-4 w-4" />
              {t('listYourVehicle')}
            </Link>
            <Link
              to="/marketplace"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#0A1613]/15 px-5 py-2.5 text-xs font-semibold text-[#0A1613] transition hover:border-[#057A55] dark:border-white/20 dark:text-white"
            >
              {t('openFullMarketplace')}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
