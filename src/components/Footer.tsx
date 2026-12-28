import React from 'react';
import { Logo } from './Logo';
import { useApp } from '../context/AppContext';

export const Footer: React.FC = () => {
  const { t, lang, setLang } = useApp();

  return (
    <footer className="bg-[#080C0B] text-white border-t border-[#E2B857]/20">
      <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo inverted />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/70">
              {t('footerTagline')}
            </p>
            <p className="mt-4 inline-flex items-center rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-3 py-1 text-[11px] font-medium text-[#F5C451]">
              Phase 1 Foundation · Representative Demo Data
            </p>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-[#F5C451]">
              Marketplace
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-white/70">
              <li><a href="#featured" className="hover:text-white">Buy a Car</a></li>
              <li><a href="#sell-cta" className="hover:text-white">Sell a Car</a></li>
              <li><a href="#brands" className="hover:text-white">Browse by Brand</a></li>
              <li><a href="#ev-discovery" className="hover:text-white">Electric Vehicles</a></li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-[#F5C451]">
              Enterprise & Logistics
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-white/70">
              <li><a href="#logistics" className="hover:text-white">AutoNexa Logistics</a></li>
              <li><a href="#fleet" className="hover:text-white">Corporate Fleet Management</a></li>
              <li><a href="#services" className="hover:text-white">150-Point Inspection</a></li>
              <li><a href="#brands" className="hover:text-white">Verified Dealer Network</a></li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-[#F5C451]">
              Platform & Localization
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-white/70">
              <li>Addis Ababa, Ethiopia</li>
              <li>Currency: Ethiopian Birr (ETB)</li>
              <li>
                <button
                  type="button"
                  onClick={() => setLang(lang === 'en' ? 'am' : 'en')}
                  className="text-[#F5C451] hover:underline"
                >
                  Switch Language: {lang === 'en' ? 'አማርኛ (Amharic)' : 'English'}
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row">
          <p>© {new Date().getFullYear()} AutoNexa. Driven by Excellence. Defined by Innovation.</p>
          <p>Driving the Next Generation. · Automotive. Technology. Mobility.</p>
        </div>
      </div>
    </footer>
  );
};
