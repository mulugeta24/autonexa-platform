import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  BadgeCheck,
  Calendar,
  Eye,
  Fuel,
  Gauge,
  Heart,
  MapPin,
  Scale,
  Settings2,
  ShieldCheck,
} from 'lucide-react';
import { FEATURED_VEHICLES, formatETB } from '../data/mockData';
import { VehicleCategory } from '../types';
import { useApp } from '../context/AppContext';

const CATEGORIES: VehicleCategory[] = [
  'All',
  'SUV',
  'Sedan',
  'Pickup',
  'Luxury',
  'Electric',
  'Hybrid',
  'Commercial',
];

export const FeaturedVehicles: React.FC = () => {
  const {
    lang,
    t,
    favorites,
    toggleFavorite,
    compareIds,
    toggleCompare,
    setActiveVehicle,
    searchFilters,
    setSearchFilters,
  } = useApp();

  const [selectedCategory, setSelectedCategory] = useState<VehicleCategory>('All');

  const filteredVehicles = useMemo(() => {
    return FEATURED_VEHICLES.filter((v) => {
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
  }, [selectedCategory, searchFilters]);

  return (
    <section
      id="featured"
      className="relative bg-[#F1F5F4]/65 py-24 sm:py-28 dark:bg-[#0A1814]/80"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="inline-block text-[11px] font-bold uppercase tracking-[0.22em] text-[#065F46] dark:text-[#D4AF37]">
              {t('featuredEyebrow')}
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#032B22] sm:text-4xl dark:text-white">
              {t('featuredTitle')}
            </h2>
            <p className="mt-2.5 max-w-2xl text-base text-[#64748B] dark:text-white/65">
              {t('featuredSubtitle')}
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs text-[#64748B] dark:text-white/60">
            <span className="rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-3 py-1 font-semibold text-[#032B22] dark:text-[#F5C451]">
              Sample Inventory · {filteredVehicles.length} shown
            </span>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="mb-10 flex gap-2 overflow-x-auto pb-2">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`shrink-0 rounded-full px-5 py-2 text-xs font-semibold transition-all sm:text-[13px] ${
                  active
                    ? 'bg-[#032B22] text-[#F5C451] shadow-md dark:bg-[#D4AF37] dark:text-[#032B22]'
                    : 'border border-[#032B22]/10 bg-white text-[#64748B] hover:border-[#065F46] hover:text-[#032B22] dark:border-white/10 dark:bg-white/5 dark:text-white/75'
                }`}
              >
                {cat === 'All' ? 'All Vehicles' : cat}
              </button>
            );
          })}
        </div>

        {/* Empty State */}
        {filteredVehicles.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-[#032B22]/20 bg-white p-14 text-center dark:border-white/15 dark:bg-[#0B1F19]">
            <p className="font-display text-xl font-bold text-[#032B22] dark:text-white">
              No vehicles match those exact filters
            </p>
            <p className="mt-2 text-sm text-[#64748B] dark:text-white/60">
              Try resetting your search filters or switching to another vehicle category.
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
                  maxPrice: null,
                  category: 'All',
                });
              }}
              className="mt-5 rounded-full bg-[#065F46] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#032B22]"
            >
              Show All Vehicles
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
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: idx * 0.04 }}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[#032B22]/8 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#D4AF37]/50 hover:shadow-[0_20px_50px_rgba(3,43,34,0.10)] dark:border-white/10 dark:bg-[#0B1E18]"
                >
                  {/* Image Header */}
                  <div className="relative aspect-[16/11] overflow-hidden bg-[#032B22]">
                    <img
                      src={vehicle.image}
                      alt={vehicle.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#032B22]/60 via-transparent to-transparent" />

                    {/* Top badges */}
                    <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
                      <span className="rounded-full bg-[#032B22]/85 px-2.5 py-1 text-[10.5px] font-semibold text-[#F5C451] backdrop-blur-md">
                        {vehicle.condition}
                      </span>
                      {vehicle.fuelType === 'Electric' && (
                        <span className="rounded-full bg-[#10B981] px-2.5 py-1 text-[10.5px] font-bold text-white">
                          EV
                        </span>
                      )}
                    </div>

                    {/* Top right actions */}
                    <div className="absolute right-3 top-3 flex gap-1.5">
                      <button
                        type="button"
                        onClick={() => toggleFavorite(vehicle.id, vehicle.name)}
                        aria-label={`Save ${vehicle.name} to favorites`}
                        className={`flex h-8 w-8 items-center justify-center rounded-full backdrop-blur-md transition ${
                          isFav
                            ? 'bg-[#DC2626] text-white'
                            : 'bg-[#032B22]/60 text-white hover:bg-[#032B22]'
                        }`}
                      >
                        <Heart className={`h-3.5 w-3.5 ${isFav ? 'fill-current' : ''}`} />
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleCompare(vehicle.id, vehicle.name)}
                        aria-label={`Compare ${vehicle.name}`}
                        className={`flex h-8 w-8 items-center justify-center rounded-full backdrop-blur-md transition ${
                          isCompared
                            ? 'bg-[#D4AF37] text-[#032B22]'
                            : 'bg-[#032B22]/60 text-white hover:bg-[#032B22]'
                        }`}
                      >
                        <Scale className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    {/* Bottom image inspection badge */}
                    <div className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full bg-white/92 px-2.5 py-1 text-[10.5px] font-semibold text-[#032B22] backdrop-blur-md">
                      <ShieldCheck className="h-3.5 w-3.5 text-[#10B981]" />
                      <span>{vehicle.inspectionStatus}</span>
                      <span className="tabular-nums text-[#065F46]">· {vehicle.inspectionScore}/100</span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center justify-between text-[11px] font-medium text-[#64748B] dark:text-white/55">
                      <span className="uppercase tracking-wider">{vehicle.brand}</span>
                      <span className="inline-flex items-center gap-1 text-[#065F46] dark:text-[#10B981]">
                        <BadgeCheck className="h-3.5 w-3.5" />
                        Verified Dealer
                      </span>
                    </div>

                    <h3 className="mt-1.5 font-display text-[17px] font-bold leading-snug text-[#032B22] dark:text-white">
                      {vehicle.name}
                    </h3>

                    <p className="mt-1 inline-flex items-center gap-1 text-xs text-[#64748B] dark:text-white/60">
                      <MapPin className="h-3.5 w-3.5 text-[#D4AF37]" />
                      {vehicle.location}
                    </p>

                    {/* Specs Grid */}
                    <div className="mt-4 grid grid-cols-2 gap-y-2 border-y border-[#032B22]/8 py-3 text-xs text-[#101614]/80 dark:border-white/10 dark:text-white/75">
                      <span className="inline-flex items-center gap-1.5 tabular-nums">
                        <Calendar className="h-3.5 w-3.5 text-[#64748B]" />
                        {vehicle.year}
                      </span>
                      <span className="inline-flex items-center gap-1.5 tabular-nums">
                        <Gauge className="h-3.5 w-3.5 text-[#64748B]" />
                        {vehicle.mileageKm.toLocaleString()} km
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Fuel className="h-3.5 w-3.5 text-[#64748B]" />
                        {vehicle.fuelType}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Settings2 className="h-3.5 w-3.5 text-[#64748B]" />
                        {vehicle.transmission}
                      </span>
                    </div>

                    {/* Price + CTA */}
                    <div className="mt-auto flex items-end justify-between gap-2 pt-4">
                      <div>
                        <p className="text-[10.5px] font-medium uppercase tracking-wider text-[#64748B] dark:text-white/50">
                          Sample Price
                        </p>
                        <p className="font-display text-lg font-bold text-[#032B22] tabular-nums dark:text-[#F5C451]">
                          {formatETB(vehicle.priceETB, lang)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setActiveVehicle(vehicle)}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#032B22] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#065F46] dark:bg-[#D4AF37] dark:text-[#032B22] dark:hover:bg-[#F5C451]"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        Details
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
