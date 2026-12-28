import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BadgeCheck,
  Calendar,
  Eye,
  Fuel,
  Gauge,
  Heart,
  MapPin,
  Scale,
  Search,
  Settings2,
  ShieldCheck,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { BRANDS, ETHIOPIAN_LOCATIONS, formatETB } from '../data/mockData';
import { VehicleCategory } from '../types';
import { useApp } from '../context/AppContext';

const CATEGORIES: VehicleCategory[] = [
  'All',
  'SUV',
  'Sedan',
  'Hatchback',
  'Coupe',
  'Convertible',
  'Pickup',
  'Van',
  'Truck',
  'Electric',
  'Hybrid',
  'Luxury',
  'Commercial',
];

export const MarketplacePage: React.FC = () => {
  const {
    lang,
    vehicles,
    favorites,
    toggleFavorite,
    compareIds,
    toggleCompare,
    searchFilters,
    setSearchFilters,
  } = useApp();

  const [sortBy, setSortBy] = useState<'newest' | 'price-asc' | 'price-desc' | 'mileage'>('newest');
  const [maxPriceMillions, setMaxPriceMillions] = useState<number>(30);
  const [selectedCat, setSelectedCat] = useState<VehicleCategory>('All');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const filtered = useMemo(() => {
    const q = searchFilters.query.trim().toLowerCase();
    const list = vehicles.filter((v) => {
      const catOk = selectedCat === 'All' || v.category.includes(selectedCat);
      const brandOk = searchFilters.brand === 'All Brands' || v.brand === searchFilters.brand;
      const fuelOk = searchFilters.fuelType === 'All Fuel' || v.fuelType === searchFilters.fuelType;
      const transOk = searchFilters.transmission === 'All' || v.transmission === searchFilters.transmission;
      const locOk =
        searchFilters.location === 'All Locations' ||
        v.location.toLowerCase().includes(searchFilters.location.toLowerCase().split(' · ')[0]);
      const priceOk = v.priceETB <= maxPriceMillions * 1_000_000;
      const qOk =
        !q ||
        v.name.toLowerCase().includes(q) ||
        v.brand.toLowerCase().includes(q) ||
        v.location.toLowerCase().includes(q) ||
        v.fuelType.toLowerCase().includes(q) ||
        v.description.toLowerCase().includes(q);
      return catOk && brandOk && fuelOk && transOk && locOk && priceOk && qOk;
    });

    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.priceETB - b.priceETB);
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.priceETB - a.priceETB);
    if (sortBy === 'mileage') return [...list].sort((a, b) => a.mileageKm - b.mileageKm);
    return [...list].sort((a, b) => b.year - a.year);
  }, [vehicles, selectedCat, searchFilters, maxPriceMillions, sortBy]);

  const resetAll = () => {
    setSelectedCat('All');
    setMaxPriceMillions(30);
    setSortBy('newest');
    setSearchFilters({
      query: '',
      brand: 'All Brands',
      location: 'All Locations',
      fuelType: 'All Fuel',
      transmission: 'All',
      maxPrice: null,
      category: 'All',
    });
  };

  return (
    <div className="min-h-screen bg-[#FAFAF7] pt-28 pb-24 dark:bg-[#07110E]">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#065F46] dark:text-[#D4AF37]">
              Live Dynamic Marketplace
            </span>
            <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#032B22] sm:text-4xl dark:text-white">
              Browse Verified Vehicles
            </h1>
            <p className="mt-1.5 text-sm text-[#64748B] dark:text-white/65">
              Showing <strong className="text-[#032B22] dark:text-[#F5C451]">{filtered.length}</strong> of{' '}
              {vehicles.length} live listings (includes any vehicles you publish via Sell a Car).
            </p>
          </div>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen((p) => !p)}
              className="inline-flex items-center gap-2 rounded-xl border border-[#032B22]/15 bg-white px-4 py-2.5 text-xs font-semibold text-[#032B22] lg:hidden dark:bg-white/5 dark:text-white"
            >
              <SlidersHorizontal className="h-4 w-4" />
              Filters
            </button>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              aria-label="Sort vehicles"
              className="h-10 rounded-xl border border-[#032B22]/15 bg-white px-3 text-xs font-semibold text-[#032B22] outline-none dark:border-white/15 dark:bg-[#0B1E18] dark:text-white"
            >
              <option value="newest">Sort: Newest Year</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="mileage">Lowest Mileage</option>
            </select>
            <Link
              to="/sell"
              className="rounded-xl bg-[#D4AF37] px-4 py-2.5 text-xs font-bold text-[#032B22] transition hover:bg-[#F5C451]"
            >
              + List Vehicle
            </Link>
          </div>
        </div>

        {/* Category Pills */}
        <div className="mb-8 flex gap-2 overflow-x-auto pb-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCat(cat)}
              className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition ${
                selectedCat === cat
                  ? 'bg-[#032B22] text-[#F5C451] dark:bg-[#D4AF37] dark:text-[#032B22]'
                  : 'border border-[#032B22]/10 bg-white text-[#64748B] hover:border-[#065F46] dark:border-white/10 dark:bg-white/5 dark:text-white/70'
              }`}
            >
              {cat === 'All' ? 'All Vehicles' : cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Sidebar Filters */}
          <aside
            className={`${
              mobileFiltersOpen ? 'block' : 'hidden'
            } lg:block lg:col-span-3`}
          >
            <div className="sticky top-28 space-y-5 rounded-3xl border border-[#032B22]/10 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-[#0A1C17]">
              <div className="flex items-center justify-between border-b border-[#032B22]/8 pb-3 dark:border-white/10">
                <h2 className="font-display text-sm font-bold text-[#032B22] dark:text-white">
                  Filter Inventory
                </h2>
                <button
                  type="button"
                  onClick={resetAll}
                  className="text-[11px] font-semibold text-[#DC2626] hover:underline"
                >
                  Reset
                </button>
              </div>

              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
                <input
                  type="text"
                  value={searchFilters.query}
                  onChange={(e) => setSearchFilters((p) => ({ ...p, query: e.target.value }))}
                  placeholder="Keyword, model, city..."
                  className="h-10 w-full rounded-xl border border-[#032B22]/12 bg-[#FAFAF7] pl-9 pr-3 text-xs outline-none focus:border-[#065F46] dark:border-white/12 dark:bg-[#071410] dark:text-white"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                  Brand
                </label>
                <select
                  value={searchFilters.brand}
                  onChange={(e) => setSearchFilters((p) => ({ ...p, brand: e.target.value }))}
                  className="h-10 w-full rounded-xl border border-[#032B22]/12 bg-[#FAFAF7] px-3 text-xs outline-none dark:border-white/12 dark:bg-[#071410] dark:text-white"
                >
                  <option value="All Brands">All Brands</option>
                  {BRANDS.map((b) => (
                    <option key={b.id} value={b.name}>{b.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                  Fuel Type
                </label>
                <select
                  value={searchFilters.fuelType}
                  onChange={(e) => setSearchFilters((p) => ({ ...p, fuelType: e.target.value }))}
                  className="h-10 w-full rounded-xl border border-[#032B22]/12 bg-[#FAFAF7] px-3 text-xs outline-none dark:border-white/12 dark:bg-[#071410] dark:text-white"
                >
                  <option value="All Fuel">All Fuel Types</option>
                  <option value="Electric">Electric (EV)</option>
                  <option value="Hybrid">Hybrid</option>
                  <option value="Petrol">Petrol</option>
                  <option value="Diesel">Diesel</option>
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                  Transmission
                </label>
                <select
                  value={searchFilters.transmission}
                  onChange={(e) => setSearchFilters((p) => ({ ...p, transmission: e.target.value }))}
                  className="h-10 w-full rounded-xl border border-[#032B22]/12 bg-[#FAFAF7] px-3 text-xs outline-none dark:border-white/12 dark:bg-[#071410] dark:text-white"
                >
                  <option value="All">All Transmissions</option>
                  <option value="Automatic">Automatic</option>
                  <option value="Manual">Manual</option>
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                  Location
                </label>
                <select
                  value={searchFilters.location}
                  onChange={(e) => setSearchFilters((p) => ({ ...p, location: e.target.value }))}
                  className="h-10 w-full rounded-xl border border-[#032B22]/12 bg-[#FAFAF7] px-3 text-xs outline-none dark:border-white/12 dark:bg-[#071410] dark:text-white"
                >
                  {ETHIOPIAN_LOCATIONS.map((loc) => (
                    <option key={loc} value={loc}>{loc}</option>
                  ))}
                </select>
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                  <span>Max Price</span>
                  <span className="text-[#065F46] tabular-nums dark:text-[#F5C451]">
                    ETB {maxPriceMillions}M
                  </span>
                </div>
                <input
                  type="range"
                  min={2}
                  max={30}
                  step={1}
                  value={maxPriceMillions}
                  onChange={(e) => setMaxPriceMillions(Number(e.target.value))}
                  className="w-full accent-[#065F46]"
                />
              </div>

              {mobileFiltersOpen && (
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(false)}
                  className="flex w-full items-center justify-center gap-1 rounded-xl bg-[#032B22] py-2.5 text-xs font-semibold text-white lg:hidden"
                >
                  <X className="h-3.5 w-3.5" /> Apply & Close
                </button>
              )}
            </div>
          </aside>

          {/* Listings Grid */}
          <div className="lg:col-span-9">
            {filtered.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-[#032B22]/20 bg-white p-14 text-center dark:border-white/15 dark:bg-[#0A1C17]">
                <p className="font-display text-xl font-bold text-[#032B22] dark:text-white">
                  No matching vehicles found
                </p>
                <p className="mt-2 text-sm text-[#64748B]">
                  Broaden your filters or raise the maximum ETB price slider.
                </p>
                <button
                  type="button"
                  onClick={resetAll}
                  className="mt-5 rounded-full bg-[#065F46] px-6 py-2.5 text-sm font-semibold text-white"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {filtered.map((vehicle) => {
                  const isFav = favorites.includes(vehicle.id);
                  const isCompared = compareIds.includes(vehicle.id);
                  return (
                    <article
                      key={vehicle.id}
                      className="group flex flex-col overflow-hidden rounded-2xl border border-[#032B22]/8 bg-white transition hover:-translate-y-1 hover:border-[#D4AF37]/50 hover:shadow-xl dark:border-white/10 dark:bg-[#0B1E18]"
                    >
                      <div className="relative aspect-[16/11] overflow-hidden bg-[#032B22]">
                        <img
                          src={vehicle.image}
                          alt={vehicle.name}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
                          <span className="rounded-full bg-[#032B22]/85 px-2.5 py-1 text-[10.5px] font-semibold text-[#F5C451] backdrop-blur">
                            {vehicle.condition}
                          </span>
                          {vehicle.isUserSubmitted && (
                            <span className="rounded-full bg-[#F5C451] px-2.5 py-1 text-[10px] font-bold text-[#032B22]">
                              New Listing
                            </span>
                          )}
                          {vehicle.listingStatus === 'Pending Review' && (
                            <span className="rounded-full bg-[#F59E0B] px-2.5 py-1 text-[10px] font-bold text-white">
                              Pending Verification
                            </span>
                          )}
                        </div>
                        <div className="absolute right-3 top-3 flex gap-1.5">
                          <button
                            type="button"
                            onClick={() => toggleFavorite(vehicle.id, vehicle.name)}
                            aria-label="Favorite"
                            className={`flex h-8 w-8 items-center justify-center rounded-full backdrop-blur ${
                              isFav ? 'bg-[#DC2626] text-white' : 'bg-[#032B22]/65 text-white'
                            }`}
                          >
                            <Heart className={`h-3.5 w-3.5 ${isFav ? 'fill-current' : ''}`} />
                          </button>
                          <button
                            type="button"
                            onClick={() => toggleCompare(vehicle.id, vehicle.name)}
                            aria-label="Compare"
                            className={`flex h-8 w-8 items-center justify-center rounded-full backdrop-blur ${
                              isCompared ? 'bg-[#D4AF37] text-[#032B22]' : 'bg-[#032B22]/65 text-white'
                            }`}
                          >
                            <Scale className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <div className="absolute bottom-3 left-3 flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[10.5px] font-semibold text-[#032B22]">
                          <ShieldCheck className="h-3.5 w-3.5 text-[#10B981]" />
                          {vehicle.inspectionStatus}
                        </div>
                      </div>

                      <div className="flex flex-1 flex-col p-5">
                        <div className="flex items-center justify-between text-[11px] text-[#64748B]">
                          <span className="uppercase tracking-wider">{vehicle.brand}</span>
                          <span className="inline-flex items-center gap-1 text-[#065F46] dark:text-[#10B981]">
                            <BadgeCheck className="h-3.5 w-3.5" />
                            {vehicle.dealerVerified ? 'Verified' : 'Private Seller'}
                          </span>
                        </div>
                        <h3 className="mt-1 font-display text-[17px] font-bold text-[#032B22] dark:text-white">
                          {vehicle.name}
                        </h3>
                        <p className="mt-1 inline-flex items-center gap-1 text-xs text-[#64748B]">
                          <MapPin className="h-3.5 w-3.5 text-[#D4AF37]" />
                          {vehicle.location}
                        </p>
                        <div className="mt-3 grid grid-cols-2 gap-y-1.5 border-y border-[#032B22]/8 py-2.5 text-xs text-[#101614]/80 dark:border-white/10 dark:text-white/75">
                          <span className="inline-flex items-center gap-1.5 tabular-nums">
                            <Calendar className="h-3.5 w-3.5 text-[#64748B]" /> {vehicle.year}
                          </span>
                          <span className="inline-flex items-center gap-1.5 tabular-nums">
                            <Gauge className="h-3.5 w-3.5 text-[#64748B]" /> {vehicle.mileageKm.toLocaleString()} km
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <Fuel className="h-3.5 w-3.5 text-[#64748B]" /> {vehicle.fuelType}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <Settings2 className="h-3.5 w-3.5 text-[#64748B]" /> {vehicle.transmission}
                          </span>
                        </div>
                        <div className="mt-auto flex items-end justify-between pt-4">
                          <p className="font-display text-lg font-bold text-[#032B22] tabular-nums dark:text-[#F5C451]">
                            {formatETB(vehicle.priceETB, lang)}
                          </p>
                          <Link
                            to={`/vehicle/${vehicle.id}`}
                            className="inline-flex items-center gap-1.5 rounded-xl bg-[#032B22] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#065F46] dark:bg-[#D4AF37] dark:text-[#032B22]"
                          >
                            <Eye className="h-3.5 w-3.5" />
                            View Details
                          </Link>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
