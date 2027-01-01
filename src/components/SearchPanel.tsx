import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, Car, CheckCircle2, MapPin, Search, ShieldCheck, Tag, Truck } from 'lucide-react';
import { BRANDS, ETHIOPIAN_LOCATIONS } from '../data/mockData';
import { useApp } from '../context/AppContext';

type SearchTab = 'buy' | 'sell' | 'test-drive' | 'track';

export const SearchPanel: React.FC = () => {
  const navigate = useNavigate();
  const { t, shipments, createTestDrive, searchFilters, setSearchFilters, notify } = useApp();
  const [activeTab, setActiveTab] = useState<SearchTab>('buy');
  const [trackingInput, setTrackingInput] = useState(shipments[0]?.trackingId ?? 'ANX-DEL-2026-4812');
  const [trackedResult, setTrackedResult] = useState(shipments[0]);
  const [testDriveModel, setTestDriveModel] = useState('Toyota Land Cruiser 300 VX');
  const [testDriveDate, setTestDriveDate] = useState('2026-12-30');
  const [sellMake, setSellMake] = useState('');
  const [sellYear, setSellYear] = useState('2023');

  const tabs: { id: SearchTab; label: string; icon: React.ElementType }[] = [
    { id: 'buy', label: t('tabBuy'), icon: Car },
    { id: 'sell', label: t('tabSell'), icon: Tag },
    { id: 'test-drive', label: t('tabTestDrive'), icon: Calendar },
    { id: 'track', label: t('tabTrack'), icon: Truck },
  ];

  const handleBuySearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/marketplace');
    notify('Showing live filtered marketplace results', 'success');
  };

  const handleTrackLookup = (e: React.FormEvent) => {
    e.preventDefault();
    const found = shipments.find(
      (s) => s.trackingId.toLowerCase() === trackingInput.trim().toLowerCase()
    );
    if (found) {
      setTrackedResult(found);
      notify(`Found live shipment ${found.trackingId}`, 'info');
    } else {
      notify('No matching ID. Check /delivery for all active tracking IDs.', 'warning');
    }
  };

  return (
    <section
      id="search-panel"
      className="relative z-20 mx-auto -mt-28 max-w-[1320px] px-4 sm:px-6 lg:px-10"
    >
      <div className="glass-panel relative overflow-hidden rounded-[28px] p-5 sm:p-7">
        {/* Subtle top champagne-gold hairline */}
        <div className="pointer-events-none absolute inset-x-10 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#D4AF37]/75 to-transparent" />
        {/* Tabs */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-[#032B22]/8 pb-4 dark:border-white/10">
          <div className="flex flex-wrap gap-2">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-[13px] ${
                    isActive
                      ? 'bg-[#032B22] text-[#F5C451] shadow-sm dark:bg-[#D4AF37] dark:text-[#032B22]'
                      : 'text-[#64748B] hover:bg-[#F1F5F4] hover:text-[#032B22] dark:text-white/70 dark:hover:bg-white/10 dark:hover:text-white'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {tab.label}
                </button>
              );
            })}
          </div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#64748B] dark:text-white/60">
            <ShieldCheck className="h-3.5 w-3.5 text-[#10B981]" />
            {t('defaultCurrency')} <strong className="text-[#032B22] dark:text-[#F5C451]">{t('currencyCode')}</strong>
          </span>
        </div>

        {/* Tab 1: Buy a Vehicle */}
        {activeTab === 'buy' && (
          <form onSubmit={handleBuySearch} className="space-y-4">
            <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
              <div className="relative md:col-span-4">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
                <input
                  type="text"
                  value={searchFilters.query}
                  onChange={(e) => setSearchFilters((p) => ({ ...p, query: e.target.value }))}
                  placeholder={t('searchPlaceholder')}
                  className="h-12 w-full rounded-xl border border-[#032B22]/12 bg-white pl-10 pr-4 text-sm text-[#101614] outline-none transition focus:border-[#065F46] focus:ring-2 focus:ring-[#065F46]/15 dark:border-white/12 dark:bg-[#0B221B] dark:text-white"
                />
              </div>

              <div className="md:col-span-2">
                <select
                  aria-label="Vehicle brand"
                  value={searchFilters.brand}
                  onChange={(e) => setSearchFilters((p) => ({ ...p, brand: e.target.value }))}
                  className="h-12 w-full rounded-xl border border-[#032B22]/12 bg-white px-3 text-sm text-[#101614] outline-none focus:border-[#065F46] dark:border-white/12 dark:bg-[#0B221B] dark:text-white"
                >
                  <option value="All Brands">{t('allBrands')}</option>
                  {BRANDS.map((b) => (
                    <option key={b.id} value={b.name}>{b.name}</option>
                  ))}
                </select>
              </div>

              <div className="md:col-span-2">
                <select
                  aria-label="Fuel type"
                  value={searchFilters.fuelType}
                  onChange={(e) => setSearchFilters((p) => ({ ...p, fuelType: e.target.value }))}
                  className="h-12 w-full rounded-xl border border-[#032B22]/12 bg-white px-3 text-sm text-[#101614] outline-none focus:border-[#065F46] dark:border-white/12 dark:bg-[#0B221B] dark:text-white"
                >
                  <option value="All Fuel">{t('allFuelTypes')}</option>
                  <option value="Electric">{t('fuelElectric')}</option>
                  <option value="Hybrid">{t('fuelHybrid')}</option>
                  <option value="Petrol">{t('fuelPetrol')}</option>
                  <option value="Diesel">{t('fuelDiesel')}</option>
                </select>
              </div>

              <div className="relative md:col-span-2">
                <MapPin className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
                <select
                  aria-label="Location"
                  value={searchFilters.location}
                  onChange={(e) => setSearchFilters((p) => ({ ...p, location: e.target.value }))}
                  className="h-12 w-full rounded-xl border border-[#032B22]/12 bg-white pl-9 pr-3 text-sm text-[#101614] outline-none focus:border-[#065F46] dark:border-white/12 dark:bg-[#0B221B] dark:text-white"
                >
                  {ETHIOPIAN_LOCATIONS.map((loc) => (
                    <option key={loc} value={loc}>{loc}</option>
                  ))}
                </select>
              </div>

              <div className="md:col-span-2">
                <button
                  type="submit"
                  className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#065F46] px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-[#032B22] dark:bg-[#D4AF37] dark:text-[#032B22] dark:hover:bg-[#F5C451]"
                >
                  <Search className="h-4 w-4" />
                  {t('searchBtn')}
                </button>
              </div>
            </div>

            {/* Smart Quick Suggestions */}
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="font-medium text-[#64748B] dark:text-white/55">{t('popularLabel')}</span>
              {[
                { label: t('chipEVs'), apply: { fuelType: 'Electric', brand: 'All Brands', query: '' } },
                { label: t('chipLC300'), apply: { query: 'Land Cruiser', fuelType: 'All Fuel', brand: 'Toyota' } },
                { label: t('chipHybridSUVs'), apply: { fuelType: 'Hybrid', brand: 'All Brands', query: '' } },
                { label: t('chipPickups'), apply: { query: 'Hilux', location: 'All Locations', fuelType: 'All Fuel' } },
              ].map((chip) => (
                <button
                  key={chip.label}
                  type="button"
                  onClick={() => {
                    setSearchFilters((p) => ({ ...p, ...chip.apply }));
                    document.getElementById('featured')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="rounded-full border border-[#032B22]/10 bg-[#F1F5F4] px-3 py-1 font-medium text-[#032B22] transition hover:border-[#D4AF37] hover:bg-[#D4AF37]/15 dark:border-white/10 dark:bg-white/5 dark:text-white/80"
                >
                  {chip.label}
                </button>
              ))}
              {(searchFilters.query || searchFilters.brand !== 'All Brands' || searchFilters.fuelType !== 'All Fuel' || searchFilters.location !== 'All Locations') && (
                <button
                  type="button"
                  onClick={() =>
                    setSearchFilters({
                      query: '',
                      brand: 'All Brands',
                      location: 'All Locations',
                      fuelType: 'All Fuel',
                      transmission: 'All',
                      maxPrice: null,
                      category: 'All',
                    })
                  }
                  className="ml-auto font-semibold text-[#DC2626] hover:underline"
                >
                  {t('resetFilters')}
                </button>
              )}
            </div>
          </form>
        )}

        {/* Tab 2: Sell a Vehicle */}
        {activeTab === 'sell' && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              notify(`Opening 7-step listing wizard for ${sellYear} ${sellMake || 'your vehicle'}`, 'success');
              navigate('/sell');
            }}
            className="grid grid-cols-1 gap-3 md:grid-cols-12"
          >
            <input
              type="text"
              value={sellMake}
              onChange={(e) => setSellMake(e.target.value)}
              placeholder={t('sellPlaceholder')}
              className="h-12 rounded-xl border border-[#032B22]/12 bg-white px-4 text-sm outline-none focus:border-[#065F46] md:col-span-5 dark:border-white/12 dark:bg-[#0B221B] dark:text-white"
            />
            <select
              value={sellYear}
              onChange={(e) => setSellYear(e.target.value)}
              className="h-12 rounded-xl border border-[#032B22]/12 bg-white px-3 text-sm outline-none md:col-span-2 dark:border-white/12 dark:bg-[#0B221B] dark:text-white"
            >
              {['2025', '2024', '2023', '2022', '2021', '2020', '2019', 'Older'].map((y) => (
                <option key={y} value={y}>{y}</option>
              ))}
            </select>
            <select className="h-12 rounded-xl border border-[#032B22]/12 bg-white px-3 text-sm outline-none md:col-span-3 dark:border-white/12 dark:bg-[#0B221B] dark:text-white">
              <option>Addis Ababa</option>
              <option>Adama</option>
              <option>Hawassa</option>
              <option>Bahir Dar</option>
              <option>Dire Dawa</option>
            </select>
            <button
              type="submit"
              className="h-12 rounded-xl bg-[#D4AF37] px-4 text-sm font-bold text-[#032B22] transition hover:bg-[#F5C451] md:col-span-2"
            >
              {t('startListing')}
            </button>
          </form>
        )}

        {/* Tab 3: Book a Test Drive */}
        {activeTab === 'test-drive' && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              createTestDrive({
                vehicleName: testDriveModel,
                preferredDate: testDriveDate,
                showroom: 'Bole Showroom · Addis Ababa',
                customerName: 'Quick Booking Customer',
                phone: '+251 ',
              });
              navigate('/dashboard');
            }}
            className="grid grid-cols-1 gap-3 md:grid-cols-12"
          >
            <input
              type="text"
              value={testDriveModel}
              onChange={(e) => setTestDriveModel(e.target.value)}
              className="h-12 rounded-xl border border-[#032B22]/12 bg-white px-4 text-sm outline-none md:col-span-4 dark:border-white/12 dark:bg-[#0B221B] dark:text-white"
            />
            <input
              type="date"
              value={testDriveDate}
              onChange={(e) => setTestDriveDate(e.target.value)}
              className="h-12 rounded-xl border border-[#032B22]/12 bg-white px-4 text-sm outline-none md:col-span-3 dark:border-white/12 dark:bg-[#0B221B] dark:text-white"
            />
            <select className="h-12 rounded-xl border border-[#032B22]/12 bg-white px-3 text-sm outline-none md:col-span-3 dark:border-white/12 dark:bg-[#0B221B] dark:text-white">
              <option>Bole Showroom · Addis Ababa</option>
              <option>Kazanchis EV Hub · Addis Ababa</option>
              <option>Hawassa Lakeview Partner</option>
            </select>
            <button
              type="submit"
              className="h-12 rounded-xl bg-[#065F46] px-4 text-sm font-semibold text-white transition hover:bg-[#032B22] md:col-span-2"
            >
              {t('bookSlot')}
            </button>
          </form>
        )}

        {/* Tab 4: Track Delivery */}
        {activeTab === 'track' && (
          <div className="space-y-4">
            <form onSubmit={handleTrackLookup} className="flex flex-col gap-3 sm:flex-row">
              <input
                type="text"
                value={trackingInput}
                onChange={(e) => setTrackingInput(e.target.value)}
                placeholder={t('trackPlaceholder')}
                className="h-12 flex-1 rounded-xl border border-[#032B22]/12 bg-white px-4 font-mono text-sm outline-none focus:border-[#065F46] dark:border-white/12 dark:bg-[#0B221B] dark:text-white"
              />
              <button
                type="submit"
                className="h-12 rounded-xl bg-[#032B22] px-6 text-sm font-semibold text-[#F5C451] transition hover:bg-[#065F46] hover:text-white"
              >
                {t('trackBtn')}
              </button>
            </form>
            <div className="flex flex-col justify-between gap-3 rounded-2xl border border-[#065F46]/15 bg-[#F1F5F4]/80 p-4 sm:flex-row sm:items-center dark:border-[#D4AF37]/20 dark:bg-white/5">
              <div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#10B981]" />
                  <span className="font-mono text-xs font-bold text-[#032B22] dark:text-[#F5C451]">
                    {trackedResult.trackingId}
                  </span>
                  <span className="rounded-full bg-[#065F46]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#065F46] dark:bg-[#D4AF37]/20 dark:text-[#F5C451]">
                    {trackedResult.status}
                  </span>
                </div>
                <p className="mt-1 text-sm font-semibold text-[#101614] dark:text-white">
                  {trackedResult.vehicle}
                </p>
                <p className="text-xs text-[#64748B] dark:text-white/60">
                  {trackedResult.origin} → {trackedResult.destination} · {trackedResult.eta}
                </p>
              </div>
              <div className="w-full sm:w-44">
                <div className="mb-1 flex justify-between text-[11px] font-semibold tabular-nums text-[#065F46] dark:text-[#F5C451]">
                  <span>{t('demoProgress')}</span>
                  <span>{trackedResult.progressPct}%</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-[#032B22]/10 dark:bg-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#065F46] to-[#D4AF37] transition-all duration-500"
                    style={{ width: `${trackedResult.progressPct}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
