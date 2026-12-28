import React from 'react';
import { useApp } from '../context/AppContext';

interface LogoProps {
  inverted?: boolean;
  compact?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ inverted = false, compact = false }) => {
  const { lang, t } = useApp();
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-[#032B22] ring-1 ring-[#D4AF37]/50 shadow-sm">
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M4 18L10.5 5H13.5L20 18"
            stroke="#D4AF37"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M7.5 13.5L12 10.5L16.5 13.5"
            stroke="#FFFFFF"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="17.2" r="1.4" fill="#F5C451" />
        </svg>
      </span>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span
            className={`font-display text-lg font-bold tracking-tight ${
              inverted ? 'text-white' : 'text-[#032B22] dark:text-white'
            }`}
          >
            {lang === 'am' ? (
              <span className="text-[#D4AF37]">{t('brandName')}</span>
            ) : (
              <>
                Auto<span className="text-[#D4AF37]">Nexa</span>
              </>
            )}
          </span>
          <span
            className={`mt-0.5 text-[9.5px] font-medium uppercase tracking-[0.2em] ${
              inverted ? 'text-white/65' : 'text-[#64748B] dark:text-white/60'
            }`}
          >
            {t('brandTagline')}
          </span>
        </span>
      )}
    </span>
  );
};
