import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BadgeCheck,
  Calendar,
  Camera,
  Car,
  Fuel,
  Gauge,
  Heart,
  MapPin,
  Scale,
  Search,
  Settings2,
  ShieldCheck,
  ShoppingBag,
  Truck,
  User,
} from 'lucide-react';
import { formatETB } from '../data/mockData';
import { VehicleCategory } from '../types';
import { useApp } from '../context/AppContext';

type CustomerTab = 'cars' | 'saved' | 'orders' | 'testdrives' | 'deliveries' | 'profile';

const CUSTOMER_AVATAR_KEY = 'autonexa_customer_avatar';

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

export const CustomerPage: React.FC = () => {
  const {
    lang,
    user,
    setAuthModalMode,
    vehicles,
    favorites,
    toggleFavorite,
    compareIds,
    toggleCompare,
    orders,
    testDrives,
    shipments,
    notify,
  } = useApp();

  const [tab, setTab] = useState<CustomerTab>('cars');
  const [avatar, setAvatar] = useState<string>(() => {
    try {
      return localStorage.getItem(CUSTOMER_AVATAR_KEY) || '';
    } catch {
      return '';
    }
  });
  const [query, setQuery] = useState('');
  const [selectedCat, setSelectedCat] = useState<VehicleCategory>('All');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'newest'>('featured');

  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      notify('Please pick a profile image under 2MB.', 'warning');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setAvatar(reader.result);
        localStorage.setItem(CUSTOMER_AVATAR_KEY, reader.result);
        notify('Customer profile photo updated!', 'success');
      }
    };
    reader.readAsDataURL(file);
  };

  const displayName = user?.name ?? 'Valued Customer';
  const displayEmail = user?.email ?? 'Sign in to sync your personal orders';

  const sellingCars = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = vehicles.filter((v) => {
      if (v.listingStatus === 'Rejected') return false;
      const catOk = selectedCat === 'All' || v.category.includes(selectedCat);
      const qOk =
        !q ||
        v.name.toLowerCase().includes(q) ||
        v.brand.toLowerCase().includes(q) ||
        v.dealerName.toLowerCase().includes(q) ||
        v.location.toLowerCase().includes(q) ||
        v.fuelType.toLowerCase().includes(q);
      return catOk && qOk;
    });
    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.priceETB - b.priceETB);
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.priceETB - a.priceETB);
    if (sortBy === 'newest') return [...list].sort((a, b) => b.year - a.year);
    return list;
  }, [vehicles, selectedCat, query, sortBy]);

  const savedCars = useMemo(
    () => vehicles.filter((v) => favorites.includes(v.id)),
    [vehicles, favorites]
  );

  const initials = displayName
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="min-h-screen bg-[#F8FAF9] pt-28 pb-24 dark:bg-[#060E0B]">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Customer Profile Banner with Uploadable Photo */}
        <div className="mb-8 flex flex-col justify-between gap-6 rounded-3xl bg-gradient-to-r from-[#032B22] via-[#064E3B] to-[#0A1D17] p-7 text-white shadow-xl lg:flex-row lg:items-center lg:p-9">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            <label className="group relative h-24 w-24 shrink-0 cursor-pointer overflow-hidden rounded-2xl border-2 border-[#D4AF37]/70 bg-[#D4AF37]/15 shadow-lg">
              {avatar ? (
                <img src={avatar} alt={displayName} className="h-full w-full object-cover" />
              ) : (
                <div className="flex h-full w-full items-center justify-center font-display text-3xl font-extrabold text-[#F5C451]">
                  {initials || 'CU'}
                </div>
              )}
              <span className="absolute inset-0 flex flex-col items-center justify-center bg-black/55 opacity-0 transition group-hover:opacity-100">
                <Camera className="h-5 w-5 text-[#F5C451]" />
                <span className="mt-0.5 text-[9.5px] font-bold uppercase tracking-wider text-white">
                  Photo
                </span>
              </span>
              <input type="file" accept="image/*" onChange={handleAvatarUpload} className="hidden" />
            </label>

            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D4AF37]/20 px-3 py-0.5 text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#F5C451]">
                <User className="h-3.5 w-3.5" /> Customer Portal
              </span>
              <h1 className="mt-1.5 font-display text-2xl font-bold sm:text-3xl">
                {displayName}
              </h1>
              <p className="mt-0.5 text-xs text-white/75">{displayEmail}</p>
              <p className="mt-1 text-[11px] text-[#F5C451]/85">
                Hover photo to upload your image · Browse all cars for sale, compare, pay & track delivery
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {!user && (
              <button
                type="button"
                onClick={() => setAuthModalMode('signup')}
                className="rounded-full bg-[#D4AF37] px-5 py-2.5 text-xs font-bold text-[#032B22] transition hover:bg-[#F5C451]"
              >
                Register / Sign In
              </button>
            )}
            <Link
              to="/sell"
              className="rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-xs font-semibold text-white transition hover:border-[#D4AF37]"
            >
              Sell a Car
            </Link>
            <Link
              to="/delivery"
              className="rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-xs font-semibold text-white transition hover:border-[#D4AF37]"
            >
              Track Delivery
            </Link>
          </div>
        </div>

        {/* Customer Quick KPIs */}
        <div className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {[
            { label: 'All Cars for Sale', value: vehicles.filter((v) => v.listingStatus !== 'Rejected').length, icon: Car },
            { label: 'Saved Favorites', value: savedCars.length, icon: Heart },
            { label: 'My Orders', value: orders.length, icon: ShoppingBag },
            { label: 'Test Drives', value: testDrives.length, icon: Calendar },
            { label: 'Deliveries', value: shipments.length, icon: Truck },
          ].map((k) => {
            const Icon = k.icon;
            return (
              <div
                key={k.label}
                className="luxury-card rounded-2xl border border-[#0A1613]/8 bg-white p-5 dark:border-white/10 dark:bg-[#0B1714]"
              >
                <Icon className="h-5 w-5 text-[#D4AF37]" />
                <p className="mt-3 font-display text-3xl font-bold text-[#032B22] tabular-nums dark:text-white">
                  {k.value}
                </p>
                <p className="mt-0.5 text-xs text-[#64748B]">{k.label}</p>
              </div>
            );
          })}
        </div>

        {/* Tabs */}
        <div className="mb-6 flex gap-2 overflow-x-auto pb-2">
          {(
            [
              ['cars', `All Selling Cars (${sellingCars.length})`, Car],
              ['saved', `Saved Favorites (${savedCars.length})`, Heart],
              ['orders', `My Orders (${orders.length})`, ShoppingBag],
              ['testdrives', `Test Drives (${testDrives.length})`, Calendar],
              ['deliveries', `Deliveries (${shipments.length})`, Truck],
              ['profile', 'My Profile', User],
            ] as [CustomerTab, string, React.ElementType][]
          ).map(([id, label, Icon]) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-semibold transition ${
                tab === id
                  ? 'bg-[#032B22] text-[#F5C451] shadow-md dark:bg-[#D4AF37] dark:text-[#032B22]'
                  : 'border border-[#0A1613]/10 bg-white text-[#64748B] hover:border-[#D4AF37] dark:border-white/10 dark:bg-[#0B1714] dark:text-white/75'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {label}
            </button>
          ))}
        </div>

        {/* TAB 1: ALL SELLING CARS */}
        {tab === 'cars' && (
          <div className="space-y-6">
            <div className="flex flex-col gap-3 rounded-2xl border border-[#0A1613]/8 bg-white p-4 sm:flex-row sm:items-center dark:border-white/10 dark:bg-[#0B1714]">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search any car by brand, model, seller, fuel, or city..."
                  className="h-11 w-full rounded-xl border border-[#0A1613]/12 bg-[#FAFAF7] pl-10 pr-4 text-xs outline-none focus:border-[#057A55] dark:border-white/12 dark:bg-[#071410] dark:text-white"
                />
              </div>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                className="h-11 rounded-xl border border-[#0A1613]/12 bg-[#FAFAF7] px-3 text-xs font-semibold outline-none dark:border-white/12 dark:bg-[#071410] dark:text-white"
              >
                <option value="featured">Sort: Recommended</option>
                <option value="newest">Newest Year</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>

            <div className="flex gap-2 overflow-x-auto pb-1">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCat(cat)}
                  className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition ${
                    selectedCat === cat
                      ? 'bg-[#032B22] text-[#F5C451] dark:bg-[#D4AF37] dark:text-[#032B22]'
                      : 'border border-[#0A1613]/10 bg-white text-[#64748B] hover:border-[#D4AF37] dark:border-white/10 dark:bg-[#0B1714] dark:text-white/75'
                  }`}
                >
                  {cat === 'All' ? 'All Vehicles' : cat}
                </button>
              ))}
            </div>

            {sellingCars.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-[#0A1613]/15 bg-white p-14 text-center dark:border-white/15 dark:bg-[#0B1714]">
                <p className="font-display text-lg font-bold text-[#032B22] dark:text-white">
                  No cars match your search
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    setSelectedCat('All');
                  }}
                  className="mt-4 rounded-full bg-[#065F46] px-5 py-2 text-xs font-semibold text-white"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {sellingCars.map((vehicle) => {
                  const isFav = favorites.includes(vehicle.id);
                  const isCompared = compareIds.includes(vehicle.id);
                  return (
                    <article
                      key={vehicle.id}
                      className="luxury-card group flex flex-col overflow-hidden rounded-2xl border border-[#0A1613]/8 bg-white hover:-translate-y-1 hover:border-[#D4AF37]/60 hover:shadow-xl dark:border-white/10 dark:bg-[#0B1714]"
                    >
                      <Link
                        to={`/vehicle/${vehicle.id}`}
                        className="relative block aspect-[16/10.5] overflow-hidden bg-[#0A1613]"
                      >
                        <img
                          src={vehicle.image}
                          alt={vehicle.name}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                        <div className="absolute left-3 top-3 flex gap-1.5">
                          {vehicle.listingStatus === 'Sold' ? (
                            <span className="rounded-full bg-[#DC2626] px-2.5 py-1 text-[10px] font-bold uppercase text-white">
                              SOLD
                            </span>
                          ) : (
                            <span className="rounded-full bg-[#0A1613]/80 px-2.5 py-1 text-[10px] font-semibold uppercase text-[#F6CF70] backdrop-blur">
                              {vehicle.condition}
                            </span>
                          )}
                          {vehicle.isUserSubmitted && vehicle.listingStatus !== 'Sold' && (
                            <span className="rounded-full bg-[#D4AF37] px-2 py-1 text-[10px] font-bold uppercase text-[#032B22]">
                              NEW
                            </span>
                          )}
                        </div>
                        <div className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[10.5px] font-semibold text-[#0A1613]">
                          <ShieldCheck className="h-3.5 w-3.5 text-[#10B981]" />
                          {vehicle.inspectionScore}/100
                        </div>
                      </Link>

                      <div className="flex flex-1 flex-col p-5">
                        <div className="flex items-center justify-between gap-2 text-[11px] text-[#64748B]">
                          <span className="inline-flex items-center gap-1 truncate text-[#065F46] dark:text-[#10B981]">
                            <BadgeCheck className="h-3.5 w-3.5 shrink-0" />
                            {vehicle.dealerName}
                          </span>
                          <div className="flex gap-1">
                            <button
                              type="button"
                              onClick={() => toggleFavorite(vehicle.id, vehicle.name)}
                              aria-label="Favorite"
                              className={`flex h-7 w-7 items-center justify-center rounded-full border transition ${
                                isFav
                                  ? 'border-[#DC2626] bg-[#DC2626] text-white'
                                  : 'border-[#0A1613]/10 text-[#64748B]'
                              }`}
                            >
                              <Heart className={`h-3.5 w-3.5 ${isFav ? 'fill-current' : ''}`} />
                            </button>
                            <button
                              type="button"
                              onClick={() => toggleCompare(vehicle.id, vehicle.name)}
                              aria-label="Compare"
                              className={`flex h-7 w-7 items-center justify-center rounded-full border transition ${
                                isCompared
                                  ? 'border-[#D4AF37] bg-[#D4AF37] text-[#032B22]'
                                  : 'border-[#0A1613]/10 text-[#64748B]'
                              }`}
                            >
                              <Scale className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>

                        <Link
                          to={`/vehicle/${vehicle.id}`}
                          className="mt-1.5 font-display text-[17px] font-bold text-[#032B22] hover:text-[#057A55] dark:text-white dark:hover:text-[#F6CF70]"
                        >
                          {vehicle.name}
                        </Link>
                        <p className="mt-1 line-clamp-2 text-xs text-[#64748B] dark:text-white/60">
                          {vehicle.description}
                        </p>
                        <p className="mt-2 inline-flex items-center gap-1 text-[11px] text-[#64748B]">
                          <MapPin className="h-3.5 w-3.5 text-[#D4AF37]" />
                          {vehicle.location}
                        </p>

                        <div className="mt-3 grid grid-cols-2 gap-y-1.5 border-y border-[#0A1613]/8 py-2.5 text-xs text-[#0A1613]/80 dark:border-white/10 dark:text-white/75">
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
                          <p className="font-display text-lg font-bold text-[#032B22] tabular-nums dark:text-[#F6CF70]">
                            {formatETB(vehicle.priceETB, lang)}
                          </p>
                          <Link
                            to={`/vehicle/${vehicle.id}`}
                            className="inline-flex items-center gap-1 rounded-xl bg-[#032B22] px-3.5 py-2 text-xs font-semibold text-[#F5C451] transition hover:bg-[#057A55] hover:text-white"
                          >
                            {vehicle.listingStatus === 'Sold' ? 'View' : 'Buy / Pay'}
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: SAVED FAVORITES */}
        {tab === 'saved' && (
          <div className="rounded-3xl border border-[#0A1613]/8 bg-white p-6 dark:border-white/10 dark:bg-[#0B1714]">
            {savedCars.length === 0 ? (
              <p className="py-12 text-center text-sm text-[#64748B]">
                No saved cars yet. Click the heart icon on any car to save it here.
              </p>
            ) : (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {savedCars.map((v) => (
                  <Link
                    key={v.id}
                    to={`/vehicle/${v.id}`}
                    className="overflow-hidden rounded-2xl border border-[#0A1613]/10 transition hover:border-[#D4AF37] dark:border-white/10"
                  >
                    <img src={v.image} alt={v.name} className="aspect-[16/10] w-full object-cover" />
                    <div className="p-4">
                      <p className="font-display text-sm font-bold text-[#032B22] dark:text-white">{v.name}</p>
                      <p className="mt-1 text-xs font-semibold text-[#057A55] tabular-nums dark:text-[#F6CF70]">
                        {formatETB(v.priceETB, lang)}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 3: MY ORDERS & PAYMENTS */}
        {tab === 'orders' && (
          <div className="rounded-3xl border border-[#0A1613]/8 bg-white p-6 dark:border-white/10 dark:bg-[#0B1714]">
            {orders.length === 0 ? (
              <p className="py-12 text-center text-sm text-[#64748B]">
                No orders yet. Pick a car in the All Selling Cars tab to complete checkout.
              </p>
            ) : (
              <div className="space-y-3">
                {orders.map((o) => (
                  <div
                    key={o.id}
                    className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#0A1613]/10 p-4 dark:border-white/10"
                  >
                    <div className="flex items-center gap-3">
                      <img src={o.vehicleImage} alt={o.vehicleName} className="h-14 w-20 rounded-xl object-cover" />
                      <div>
                        <p className="font-mono text-xs font-bold text-[#065F46] dark:text-[#F5C451]">
                          {o.id} · {o.transactionRef}
                        </p>
                        <p className="font-display text-sm font-bold text-[#032B22] dark:text-white">{o.vehicleName}</p>
                        <p className="text-xs text-[#64748B]">
                          {o.paymentMethod} · Seller: {o.sellerName ?? 'AutoNexa Dealer'}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <span className="font-display text-base font-bold text-[#032B22] tabular-nums dark:text-[#F5C451]">
                        {formatETB(o.priceETB, lang)}
                      </span>
                      <span className="rounded-full bg-[#10B981]/15 px-3 py-1 text-[11px] font-bold text-[#065F46] dark:text-[#10B981]">
                        {o.paymentStatus}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 4: TEST DRIVES */}
        {tab === 'testdrives' && (
          <div className="rounded-3xl border border-[#0A1613]/8 bg-white p-6 dark:border-white/10 dark:bg-[#0B1714]">
            {testDrives.length === 0 ? (
              <p className="py-12 text-center text-sm text-[#64748B]">
                No test drives booked yet. Open any car page to schedule a showroom test drive.
              </p>
            ) : (
              <div className="space-y-3">
                {testDrives.map((td) => (
                  <div
                    key={td.id}
                    className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#0A1613]/10 p-4 dark:border-white/10"
                  >
                    <div>
                      <p className="font-mono text-xs font-bold text-[#065F46] dark:text-[#F5C451]">{td.id}</p>
                      <p className="font-semibold text-[#032B22] dark:text-white">{td.vehicleName}</p>
                      <p className="text-xs text-[#64748B]">
                        {td.preferredDate} · {td.showroom}
                      </p>
                    </div>
                    <span className="rounded-full bg-[#D4AF37]/20 px-3 py-1 text-xs font-bold text-[#032B22] dark:text-[#F5C451]">
                      {td.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 5: DELIVERIES */}
        {tab === 'deliveries' && (
          <div className="rounded-3xl border border-[#0A1613]/8 bg-white p-6 dark:border-white/10 dark:bg-[#0B1714]">
            <div className="space-y-3">
              {shipments.map((s) => (
                <div
                  key={s.trackingId}
                  className="rounded-2xl border border-[#0A1613]/10 p-4 dark:border-white/10"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="font-mono text-xs font-bold text-[#065F46] dark:text-[#F5C451]">
                        {s.trackingId}
                      </p>
                      <p className="font-semibold text-[#032B22] dark:text-white">{s.vehicle}</p>
                      <p className="text-xs text-[#64748B]">
                        {s.origin} → {s.destination} · {s.method}
                      </p>
                    </div>
                    <span className="rounded-full bg-[#10B981]/15 px-3 py-1 text-xs font-bold text-[#065F46] dark:text-[#10B981]">
                      {s.status} ({s.progressPct}%)
                    </span>
                  </div>
                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#F1F5F4] dark:bg-white/10">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#065F46] to-[#D4AF37]"
                      style={{ width: `${s.progressPct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 6: PROFILE */}
        {tab === 'profile' && (
          <div className="max-w-lg rounded-3xl border border-[#0A1613]/8 bg-white p-7 dark:border-white/10 dark:bg-[#0B1714]">
            <h2 className="font-display text-lg font-bold text-[#032B22] dark:text-white">
              Customer Profile Photo & Info
            </h2>
            <div className="mt-5 flex items-center gap-4">
              <div className="h-20 w-20 overflow-hidden rounded-2xl border border-[#D4AF37]/50 bg-[#032B22]">
                {avatar ? (
                  <img src={avatar} alt={displayName} className="h-full w-full object-cover" />
                ) : (
                  <div className="flex h-full w-full items-center justify-center font-display text-2xl font-bold text-[#F5C451]">
                    {initials || 'CU'}
                  </div>
                )}
              </div>
              <label className="cursor-pointer rounded-full bg-[#D4AF37] px-5 py-2 text-xs font-bold text-[#032B22] hover:bg-[#F5C451]">
                Upload New Photo
                <input type="file" accept="image/*" onChange={handleAvatarUpload} className="hidden" />
              </label>
            </div>
            <div className="mt-6 space-y-2 text-sm text-[#64748B]">
              <p><strong className="text-[#032B22] dark:text-white">Name:</strong> {displayName}</p>
              <p><strong className="text-[#032B22] dark:text-white">Email:</strong> {displayEmail}</p>
              <p><strong className="text-[#032B22] dark:text-white">Phone:</strong> {user?.phone || 'Not set'}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
