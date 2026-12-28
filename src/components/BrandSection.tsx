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
            Listing counts shown are representative Phase 1 sample metrics.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-5">
          {BRANDS.map((brand) => (
            <button
              key={brand.id}
              type="button"
              onClick={() => handleSelectBrand(brand.name)}
              className="group flex flex-col justify-between rounded-2xl border border-[#032B22]/8 bg-white p-5 text-left transition-all duration-300 hover:-translate-y-1 hover:border-[#D4AF37] hover:shadow-lg dark:border-white/10 dark:bg-[#0A1C17]"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#032B22]/5 font-display text-sm font-extrabold text-[#032B22] transition group-hover:bg-[#032B22] group-hover:text-[#F5C451] dark:bg-white/10 dark:text-[#F5C451]">
                  {brand.name.slice(0, 2).toUpperCase()}
                </span>
                <ArrowRight className="h-4 w-4 text-[#64748B]/40 transition group-hover:translate-x-0.5 group-hover:text-[#D4AF37]" />
              </div>
              <div className="mt-4">
                <h3 className="font-display text-base font-bold text-[#032B22] dark:text-white">
                  {brand.name}
                </h3>
                <p className="mt-0.5 text-[11px] text-[#64748B] dark:text-white/55">
                  {brand.highlight}
                </p>
                <p className="mt-2 text-[11px] font-semibold text-[#065F46] tabular-nums dark:text-[#D4AF37]">
                  {brand.count} sample listings
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
