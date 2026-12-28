import React, { useEffect, useState } from 'react';
import {
  Bell,
  ChevronDown,
  Globe,
  Heart,
  Menu,
  Moon,
  Scale,
  Search,
  Sun,
  X,
  Truck,
  ShieldCheck,
  Building2,
  Layers,
  Car,
  BadgeDollarSign,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { Logo } from './Logo';
import { useApp } from '../context/AppContext';

export const Navbar: React.FC = () => {
  const {
    lang,
    setLang,
    t,
    darkMode,
    toggleDarkMode,
    favorites,
    compareIds,
    setCompareDrawerOpen,
    setAuthModalMode,
    notify,
  } = useApp();

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { label: t('navHome'), href: '#hero' },
    { label: t('navBuy'), href: '#featured' },
    { label: t('navSell'), href: '#sell-cta' },
    { label: t('navDealerships'), href: '#brands' },
    { label: t('navDelivery'), href: '#logistics' },
    { label: t('navFleet'), href: '#fleet' },
    { label: t('navAbout'), href: '#why-autonexa' },
  ];

  const megaServices = [
    { icon: Car, title: t('svcMarketplace'), desc: 'Browse verified inventory', href: '#featured' },
    { icon: BadgeDollarSign, title: t('svcSell'), desc: '7-step verified listing flow', href: '#sell-cta' },
    { icon: Truck, title: t('svcDelivery'), desc: 'Nationwide enclosed transport', href: '#logistics' },
    { icon: ShieldCheck, title: t('svcInspection'), desc: '150-point certification', href: '#services' },
    { icon: Building2, title: t('svcDealers'), desc: 'Verified showroom network', href: '#brands' },
    { icon: Layers, title: t('svcFleet'), desc: 'Corporate & NGO fleets', href: '#fleet' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/92 dark:bg-[#051410]/92 backdrop-blur-xl shadow-[0_8px_32px_rgba(3,43,34,0.08)] border-b border-[#032B22]/8 dark:border-[#D4AF37]/15'
          : 'bg-gradient-to-b from-[#032B22]/85 via-[#032B22]/40 to-transparent'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-10">
        {/* Left: Logo */}
        <a href="#hero" className="shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded-xl">
          <Logo inverted={!scrolled || darkMode} />
        </a>

        {/* Center: Primary Navigation */}
        <nav className="hidden xl:flex items-center gap-1" aria-label="Primary navigation">
          {navLinks.slice(0, 4).map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`rounded-lg px-3 py-2 text-[13px] font-medium transition-colors ${
                scrolled
                  ? 'text-[#101614]/80 hover:text-[#065F46] hover:bg-[#065F46]/6 dark:text-white/80 dark:hover:text-[#F5C451] dark:hover:bg-white/5'
                  : 'text-white/88 hover:text-[#F5C451] hover:bg-white/10'
              }`}
            >
              {link.label}
            </a>
          ))}

          {/* Services Mega Menu Trigger */}
          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              onClick={() => setServicesOpen((prev) => !prev)}
              aria-expanded={servicesOpen}
              className={`inline-flex items-center gap-1 rounded-lg px-3 py-2 text-[13px] font-medium transition-colors ${
                scrolled
                  ? 'text-[#101614]/80 hover:text-[#065F46] hover:bg-[#065F46]/6 dark:text-white/80 dark:hover:text-[#F5C451] dark:hover:bg-white/5'
                  : 'text-white/88 hover:text-[#F5C451] hover:bg-white/10'
              }`}
            >
              {t('navServices')}
              <ChevronDown className={`h-3.5 w-3.5 transition-transform ${servicesOpen ? 'rotate-180' : ''}`} />
            </button>

            <AnimatePresence>
              {servicesOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.98 }}
                  transition={{ duration: 0.18 }}
                  className="absolute left-1/2 top-full mt-2 w-[540px] -translate-x-1/2 rounded-2xl border border-[#032B22]/10 bg-white p-5 shadow-2xl dark:border-[#D4AF37]/20 dark:bg-[#071914]"
                >
                  <div className="mb-3 flex items-center justify-between border-b border-[#032B22]/8 pb-2.5 dark:border-white/10">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#065F46] dark:text-[#D4AF37]">
                      AutoNexa Mobility Ecosystem
                    </span>
                    <a
                      href="#services"
                      onClick={() => setServicesOpen(false)}
                      className="text-xs font-medium text-[#64748B] hover:text-[#065F46] dark:text-white/60"
                    >
                      View all 10 services →
                    </a>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {megaServices.map((item) => {
                      const Icon = item.icon;
                      return (
                        <a
                          key={item.title}
                          href={item.href}
                          onClick={() => setServicesOpen(false)}
                          className="group flex items-start gap-3 rounded-xl p-2.5 transition-colors hover:bg-[#F1F5F4] dark:hover:bg-white/5"
                        >
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#032B22]/6 text-[#065F46] transition-colors group-hover:bg-[#032B22] group-hover:text-[#D4AF37] dark:bg-[#D4AF37]/12 dark:text-[#F5C451]">
                            <Icon className="h-4 w-4" />
                          </span>
                          <span>
                            <span className="block text-[13px] font-semibold text-[#101614] dark:text-white">
                              {item.title}
                            </span>
                            <span className="block text-[11.5px] text-[#64748B] dark:text-white/55">
                              {item.desc}
                            </span>
                          </span>
                        </a>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {navLinks.slice(4).map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`rounded-lg px-3 py-2 text-[13px] font-medium transition-colors ${
                scrolled
                  ? 'text-[#101614]/80 hover:text-[#065F46] hover:bg-[#065F46]/6 dark:text-white/80 dark:hover:text-[#F5C451] dark:hover:bg-white/5'
                  : 'text-white/88 hover:text-[#F5C451] hover:bg-white/10'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Utilities & Auth */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <a
            href="#search-panel"
            aria-label="Search vehicles"
            className={`hidden sm:flex h-9 w-9 items-center justify-center rounded-full transition-colors ${
              scrolled
                ? 'text-[#101614]/75 hover:bg-[#F1F5F4] dark:text-white/80 dark:hover:bg-white/10'
                : 'text-white/90 hover:bg-white/15'
            }`}
          >
            <Search className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={() => notify(`${favorites.length} saved vehicle(s) in your Favorites`, 'info')}
            aria-label="Favorites"
            className={`relative hidden sm:flex h-9 w-9 items-center justify-center rounded-full transition-colors ${
              scrolled
                ? 'text-[#101614]/75 hover:bg-[#F1F5F4] dark:text-white/80 dark:hover:bg-white/10'
                : 'text-white/90 hover:bg-white/15'
            }`}
          >
            <Heart className="h-4 w-4" />
            {favorites.length > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#D4AF37] px-1 text-[10px] font-bold text-[#032B22] tabular-nums">
                {favorites.length}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setCompareDrawerOpen(true)}
            aria-label="Compare vehicles"
            className={`relative flex h-9 w-9 items-center justify-center rounded-full transition-colors ${
              scrolled
                ? 'text-[#101614]/75 hover:bg-[#F1F5F4] dark:text-white/80 dark:hover:bg-white/10'
                : 'text-white/90 hover:bg-white/15'
            }`}
          >
            <Scale className="h-4 w-4" />
            {compareIds.length > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#065F46] px-1 text-[10px] font-bold text-white tabular-nums">
                {compareIds.length}
              </span>
            )}
          </button>

          <div className="relative hidden md:block">
            <button
              type="button"
              onClick={() => setNotifOpen((p) => !p)}
              aria-label="Notifications"
              className={`relative flex h-9 w-9 items-center justify-center rounded-full transition-colors ${
                scrolled
                  ? 'text-[#101614]/75 hover:bg-[#F1F5F4] dark:text-white/80 dark:hover:bg-white/10'
                  : 'text-white/90 hover:bg-white/15'
              }`}
            >
              <Bell className="h-4 w-4" />
              <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-[#D4AF37]" />
            </button>
            <AnimatePresence>
              {notifOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  className="absolute right-0 top-full mt-2 w-72 rounded-2xl border border-[#032B22]/10 bg-white p-4 shadow-xl dark:border-[#D4AF37]/20 dark:bg-[#071914]"
                >
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#065F46] dark:text-[#D4AF37]">
                    Demo Notifications
                  </p>
                  <div className="space-y-2.5 text-xs">
                    <div className="rounded-xl bg-[#F1F5F4] p-2.5 dark:bg-white/5">
                      <p className="font-semibold text-[#101614] dark:text-white">Shipment ANX-DEL-2026-4812</p>
                      <p className="mt-0.5 text-[#64748B] dark:text-white/60">In Transit toward Hawassa (Sample data).</p>
                    </div>
                    <div className="rounded-xl bg-[#F1F5F4] p-2.5 dark:bg-white/5">
                      <p className="font-semibold text-[#101614] dark:text-white">2025 BYD Han EV Added</p>
                      <p className="mt-0.5 text-[#64748B] dark:text-white/60">Verified EV listing available in Old Airport.</p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button
            type="button"
            onClick={toggleDarkMode}
            aria-label="Toggle color theme"
            className={`flex h-9 w-9 items-center justify-center rounded-full transition-colors ${
              scrolled
                ? 'text-[#101614]/75 hover:bg-[#F1F5F4] dark:text-white/80 dark:hover:bg-white/10'
                : 'text-white/90 hover:bg-white/15'
            }`}
          >
            {darkMode ? <Sun className="h-4 w-4 text-[#F5C451]" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setLang(lang === 'en' ? 'am' : 'en')}
            className={`inline-flex h-9 items-center gap-1.5 rounded-full border px-2.5 text-xs font-semibold transition-colors ${
              scrolled
                ? 'border-[#032B22]/15 text-[#032B22] hover:bg-[#F1F5F4] dark:border-[#D4AF37]/30 dark:text-[#F5C451] dark:hover:bg-white/5'
                : 'border-white/30 bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            <Globe className="h-3.5 w-3.5" />
            <span>{lang === 'en' ? 'አማ' : 'EN'}</span>
          </button>

          <button
            type="button"
            onClick={() => setAuthModalMode('signin')}
            className={`hidden lg:inline-flex h-9 items-center rounded-full px-3.5 text-xs font-semibold transition-colors ${
              scrolled
                ? 'text-[#032B22] hover:bg-[#F1F5F4] dark:text-white dark:hover:bg-white/10'
                : 'text-white hover:bg-white/15'
            }`}
          >
            {t('navSignIn')}
          </button>

          <button
            type="button"
            onClick={() => setAuthModalMode('signup')}
            className="hidden sm:inline-flex h-9 items-center rounded-full bg-[#D4AF37] px-4 text-xs font-bold text-[#032B22] shadow-sm transition-all hover:bg-[#F5C451] hover:shadow-md"
          >
            {t('navCreateAccount')}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((p) => !p)}
            aria-label="Toggle menu"
            className={`flex xl:hidden h-9 w-9 items-center justify-center rounded-full transition-colors ${
              scrolled
                ? 'text-[#032B22] hover:bg-[#F1F5F4] dark:text-white dark:hover:bg-white/10'
                : 'text-white hover:bg-white/15'
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-[#D4AF37]/20 bg-[#032B22] text-white xl:hidden"
          >
            <div className="space-y-1 px-4 py-5">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-xl px-4 py-2.5 text-sm font-medium text-white/90 hover:bg-white/10 hover:text-[#F5C451]"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#services"
                onClick={() => setMobileOpen(false)}
                className="block rounded-xl px-4 py-2.5 text-sm font-medium text-white/90 hover:bg-white/10 hover:text-[#F5C451]"
              >
                {t('navServices')}
              </a>
              <div className="grid grid-cols-2 gap-2.5 pt-4 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    setAuthModalMode('signin');
                  }}
                  className="rounded-xl border border-white/25 py-2.5 text-sm font-semibold text-white"
                >
                  {t('navSignIn')}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    setAuthModalMode('signup');
                  }}
                  className="rounded-xl bg-[#D4AF37] py-2.5 text-sm font-bold text-[#032B22]"
                >
                  {t('navCreateAccount')}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
