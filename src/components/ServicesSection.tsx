import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  BadgeDollarSign,
  Building2,
  Car,
  Cog,
  FileCheck2,
  Landmark,
  Layers,
  ShieldCheck,
  Truck,
  Wrench,
} from 'lucide-react';
import { AUTOMOTIVE_SERVICES } from '../data/mockData';
import { useApp } from '../context/AppContext';

const ICON_MAP: Record<string, React.ElementType> = {
  Car,
  BadgeDollarSign,
  Truck,
  ShieldCheck,
  Building2,
  Layers,
  Wrench,
  Landmark,
  FileCheck2,
  Cog,
};

export const ServicesSection: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useApp();

  return (
    <section id="services" className="relative subtle-grid-bg py-24 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-block text-[11px] font-bold uppercase tracking-[0.22em] text-[#065F46] dark:text-[#D4AF37]">
              {t('servicesEyebrow')}
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#032B22] sm:text-4xl dark:text-white">
              {t('servicesTitle')}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#64748B] dark:text-white/65">
              {t('servicesSubtitle')}
            </p>
          </div>
          <a
            href="#featured"
            className="inline-flex items-center gap-2 self-start rounded-full border border-[#032B22]/15 bg-white px-5 py-2.5 text-sm font-semibold text-[#032B22] transition hover:border-[#D4AF37] hover:bg-[#032B22] hover:text-[#F5C451] dark:border-[#D4AF37]/30 dark:bg-white/5 dark:text-white"
          >
            {t('exploreEcosystem')}
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {AUTOMOTIVE_SERVICES.map((svc, idx) => {
            const Icon = ICON_MAP[svc.icon] ?? Car;
            const handleClick = () => {
              if (svc.id === 'marketplace' || svc.id === 'inspection' || svc.id === 'parts' || svc.id === 'maintenance' || svc.id === 'financing' || svc.id === 'insurance') {
                navigate('/marketplace');
              } else if (svc.id === 'delivery') {
                navigate('/delivery');
              } else if (svc.id === 'sell') {
                navigate('/sell');
              } else {
                navigate('/dashboard');
              }
            };

            return (
              <motion.button
                key={svc.id}
                type="button"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.03 }}
                onClick={handleClick}
                className="luxury-card group flex h-full flex-col rounded-2xl border border-[#0A1613]/8 bg-white/95 p-5 text-left backdrop-blur-sm hover:-translate-y-1 hover:border-[#D4AF37]/60 hover:shadow-[0_18px_44px_rgba(3,43,34,0.09)] dark:border-white/10 dark:bg-[#0B1714]/95 dark:hover:border-[#D4AF37]/50"
              >
                <div className="flex items-start justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F1F5F4] text-[#065F46] transition-colors duration-300 group-hover:bg-[#032B22] group-hover:text-[#F5C451] dark:bg-[#D4AF37]/12 dark:text-[#F5C451]">
                    <Icon className="h-5 w-5" />
                  </span>
                  {svc.badge ? (
                    <span className="rounded-full bg-[#D4AF37]/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#032B22] dark:text-[#F5C451]">
                      {t('badgeNationwide')}
                    </span>
                  ) : (
                    <ArrowUpRight className="h-4 w-4 text-[#64748B]/50 transition group-hover:text-[#D4AF37]" />
                  )}
                </div>

                <h3 className="mt-4 font-display text-[15px] font-bold text-[#032B22] dark:text-white">
                  {t(svc.titleKey)}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#64748B] dark:text-white/60">
                  {t(svc.descKey)}
                </p>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
