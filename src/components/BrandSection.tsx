import React from 'react';
import { ArrowRight } from 'lucide-react';
import { BRANDS } from '../data/mockData';
import { useApp } from '../context/AppContext';

export const BrandSection: React.FC = () => {
  const { t, setSearchFilters, notify } = useApp();

  const handleSelectBrand = (brandName: string) => {
    setSearchFilters((prev) => ({
      ...prev,
      brand: brandName,
      query: '',
    }));
    notify(`Filtered inventory to ${brandName}`, 'info');
    document.getElementById('featured')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="brands" className="py-24 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-block text-[11px] font-bold uppercase tracking-[0.22em] text-[#065F46] dark:text-[#D4AF37]">
              {t('brandsEyebrow')}
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#032B22] sm:text-4xl dark:text-white">
              {t('brandsTitle')}
            </h2>
          </div>
          <p className="text-xs text-[#64748B] dark:text-white/55">
            {t('brandsNote')}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {BRANDS.map((brand) => (
            <button
              key={brand.id}
              type="button"
              onClick={() => handleSelectBrand(brand.name)}
              className="luxury-card group flex flex-col justify-between rounded-2xl border border-[#0A1613]/8 bg-white p-5 text-left hover:-translate-y-1 hover:border-[#D4AF37]/75 hover:shadow-[0_18px_40px_rgba(3,43,34,0.08)] dark:border-white/10 dark:bg-[#0B1714]"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#032B22]/6 font-display text-sm font-extrabold tracking-tight text-[#032B22] transition-colors group-hover:bg-[#032B22] group-hover:text-[#F6CF70] dark:bg-white/10 dark:text-[#F6CF70]">
                  {brand.name.slice(0, 2).toUpperCase()}
                </span>
                <span className="rounded-full bg-[#F2F4F3] px-2 py-0.5 text-[10px] font-medium text-[#5B6663] dark:bg-white/8 dark:text-white/55">
                  {brand.origin}
                </span>
              </div>
              <div className="mt-4">
                <div className="flex items-center justify-between gap-1">
                  <h3 className="font-display text-[15px] font-bold text-[#0A1613] dark:text-white">
                    {brand.name}
                  </h3>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#5B6663]/40 transition group-hover:translate-x-0.5 group-hover:text-[#D4AF37]" />
                </div>
                <p className="mt-0.5 text-[11px] text-[#5B6663] dark:text-white/55">
                  {brand.highlight}
                </p>
                <p className="mt-2.5 text-[11px] font-semibold text-[#057A55] tabular-nums dark:text-[#E2B857]">
                  {brand.count} {t('sampleListings')}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
