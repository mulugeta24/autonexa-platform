import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Bell,
  Globe,
  Heart,
  LayoutDashboard,
  LogOut,
  Menu,
  Moon,
  Scale,
  ShieldCheck,
  Sun,
  X,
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
    user,
    logout,
    notifications,
    markAllNotificationsRead,
  } = useApp();

  const location = useLocation();
  const isHome = location.pathname === '/';
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const unreadCount = notifications.filter((n) => !n.read).length;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const solidNav = scrolled || !isHome;

  const navLinks: { label: string; to: string; isAdmin?: boolean }[] = [
    { label: t('navHome'), to: '/' },
    { label: t('navMarketplace'), to: '/marketplace' },
    { label: t('navSellShort'), to: '/sell' },
    { label: t('navDelivery'), to: '/delivery' },
    ...(user?.role === 'customer' || user?.role === 'admin'
      ? [{ label: t('navCustomer'), to: '/customer' }]
      : []),
    ...(user?.role === 'dealer' || user?.role === 'admin'
      ? [{ label: t('navDashboard'), to: '/dashboard' }]
      : []),
    ...(user?.role === 'admin'
      ? [{ label: t('navAdmin'), to: '/admin', isAdmin: true }]
      : []),
  ];

  const iconBtnClass = solidNav
    ? 'text-[#0A1613]/75 hover:bg-[#F1F5F4] hover:text-[#032B22] dark:text-white/80 dark:hover:bg-white/10 dark:hover:text-white'
    : 'text-white/90 hover:bg-white/15 hover:text-white';

  const accountTarget =
    user?.role === 'admin' ? '/admin' : user?.role === 'customer' ? '/customer' : '/dashboard';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        solidNav
          ? 'bg-white/95 dark:bg-[#051410]/95 backdrop-blur-xl shadow-[0_8px_32px_rgba(3,43,34,0.08)] border-b border-[#032B22]/8 dark:border-[#D4AF37]/15'
          : 'bg-gradient-to-b from-[#032B22]/90 via-[#032B22]/45 to-transparent'
      }`}
    >
      <div className="mx-auto flex h-[74px] max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Left: Brand Logo */}
        <Link
          to="/"
          className="shrink-0 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
        >
          <Logo inverted={!solidNav || darkMode} />
        </Link>

        {/* Center: Clean, Uncluttered Navigation with Prominent Admin Tab */}
        <nav
          className="hidden lg:flex items-center gap-1 rounded-full border border-white/10 bg-black/10 p-1 backdrop-blur-md dark:border-white/10 dark:bg-white/5"
          aria-label="Primary navigation"
          style={
            solidNav
              ? {
                  backgroundColor: darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(3,43,34,0.04)',
                  borderColor: darkMode ? 'rgba(212,175,55,0.16)' : 'rgba(3,43,34,0.08)',
                }
              : undefined
          }
        >
          {navLinks.map((link) => {
            const active = location.pathname === link.to;
            if (link.isAdmin) {
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-1.5 text-[12.5px] font-bold transition-all ${
                    active
                      ? 'bg-[#D4AF37] text-[#032B22] shadow-sm'
                      : solidNav
                      ? 'border border-[#D4AF37]/50 bg-[#D4AF37]/12 text-[#032B22] hover:bg-[#D4AF37] hover:text-[#032B22] dark:text-[#F5C451] dark:hover:text-[#032B22]'
                      : 'border border-[#D4AF37]/60 bg-[#D4AF37]/18 text-[#F5C451] hover:bg-[#D4AF37] hover:text-[#032B22]'
                  }`}
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  {link.label}
                </Link>
              );
            }
            return (
              <Link
                key={link.to}
                to={link.to}
                className={`shrink-0 whitespace-nowrap rounded-full px-3 py-1.5 text-[12.5px] font-semibold transition-all ${
                  active
                    ? solidNav
                      ? 'bg-[#032B22] text-[#F5C451] shadow-sm dark:bg-[#D4AF37] dark:text-[#032B22]'
                      : 'bg-white/20 text-[#F5C451]'
                    : solidNav
                    ? 'text-[#0A1613]/80 hover:bg-white hover:text-[#032B22] dark:text-white/80 dark:hover:bg-white/10 dark:hover:text-[#F5C451]'
                    : 'text-white/88 hover:bg-white/12 hover:text-[#F5C451]'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right: Utilities & Account */}
        <div className="flex shrink-0 items-center gap-1.5">
          <Link
            to="/customer"
            aria-label="Saved Favorites"
            className={`relative hidden sm:flex h-9 w-9 items-center justify-center rounded-full transition-colors ${iconBtnClass}`}
          >
            <Heart className="h-4 w-4" />
            {favorites.length > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#D4AF37] px-1 text-[10px] font-bold text-[#032B22] tabular-nums">
                {favorites.length}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={() => setCompareDrawerOpen(true)}
            aria-label="Compare vehicles"
            className={`relative flex h-9 w-9 items-center justify-center rounded-full transition-colors ${iconBtnClass}`}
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
              onClick={() => {
                setNotifOpen((p) => !p);
                markAllNotificationsRead();
              }}
              aria-label="Notifications"
              className={`relative flex h-9 w-9 items-center justify-center rounded-full transition-colors ${iconBtnClass}`}
            >
              <Bell className="h-4 w-4" />
              {unreadCount > 0 && (
                <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-[#D4AF37]" />
              )}
            </button>
            <AnimatePresence>
              {notifOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  className="absolute right-0 top-full mt-2 w-80 rounded-2xl border border-[#032B22]/10 bg-white p-4 shadow-2xl dark:border-[#D4AF37]/20 dark:bg-[#071914]"
                >
                  <div className="mb-2.5 flex items-center justify-between">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#065F46] dark:text-[#D4AF37]">
                      {t('navActivityFeed')} ({notifications.length})
                    </p>
                    {user?.role === 'admin' && (
                      <Link
                        to="/admin"
                        onClick={() => setNotifOpen(false)}
                        className="text-[11px] font-semibold text-[#D4AF37] hover:underline"
                      >
                        {t('navAdmin')} →
                      </Link>
                    )}
                  </div>
                  <div className="max-h-72 space-y-2 overflow-y-auto text-xs">
                    {notifications.map((n) => (
                      <div key={n.id} className="rounded-xl bg-[#F1F5F4] p-2.5 dark:bg-white/5">
                        <div className="flex items-center justify-between gap-2">
                          <p className="font-semibold text-[#101614] dark:text-white">{n.title}</p>
                          <span className="shrink-0 text-[10px] text-[#64748B]">{n.time}</span>
                        </div>
                        <p className="mt-0.5 text-[#64748B] dark:text-white/60">{n.message}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button
            type="button"
            onClick={toggleDarkMode}
            aria-label="Toggle color theme"
            className={`flex h-9 w-9 items-center justify-center rounded-full transition-colors ${iconBtnClass}`}
          >
            {darkMode ? <Sun className="h-4 w-4 text-[#F5C451]" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setLang(lang === 'en' ? 'am' : 'en')}
            className={`inline-flex h-9 items-center gap-1 rounded-full border px-2.5 text-xs font-semibold transition-colors ${
              solidNav
                ? 'border-[#032B22]/15 text-[#032B22] hover:bg-[#F1F5F4] dark:border-[#D4AF37]/30 dark:text-[#F5C451] dark:hover:bg-white/5'
                : 'border-white/30 bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            <Globe className="h-3.5 w-3.5" />
            <span>{lang === 'en' ? 'አማ' : 'EN'}</span>
          </button>

          {user ? (
            <div className="hidden sm:flex items-center gap-1.5">
              <Link
                to={accountTarget}
                className="inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#065F46] px-3.5 text-xs font-semibold text-white transition hover:bg-[#032B22]"
              >
                {user.role === 'admin' ? (
                  <ShieldCheck className="h-3.5 w-3.5 text-[#F5C451]" />
                ) : (
                  <LayoutDashboard className="h-3.5 w-3.5 text-[#F5C451]" />
                )}
                {user.name.split(' ')[0]}
              </Link>
              <button
                type="button"
                onClick={logout}
                aria-label={t('navExit')}
                title={t('navExit')}
                className="flex h-9 w-9 items-center justify-center rounded-full text-[#DC2626] transition hover:bg-[#DC2626]/12"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setAuthModalMode('signin')}
              className="hidden sm:inline-flex h-9 items-center whitespace-nowrap rounded-full bg-[#D4AF37] px-4 text-xs font-bold text-[#032B22] shadow-sm transition-all hover:bg-[#F5C451] hover:shadow-md"
            >
              {t('navSignIn')}
            </button>
          )}

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((p) => !p)}
            aria-label="Toggle menu"
            className={`flex lg:hidden h-9 w-9 items-center justify-center rounded-full transition-colors ${iconBtnClass}`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-[#D4AF37]/20 bg-[#032B22] text-white lg:hidden"
          >
            <div className="space-y-1 px-4 py-5">
              {navLinks.map((link) => {
                const active = location.pathname === link.to;
                return (
                  <Link
                    key={link.to}
                    to={link.to}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                      link.isAdmin
                        ? 'border border-[#D4AF37]/40 bg-[#D4AF37]/15 text-[#F5C451]'
                        : active
                        ? 'bg-white/15 text-[#F5C451]'
                        : 'text-white/90 hover:bg-white/10 hover:text-[#F5C451]'
                    }`}
                  >
                    {link.isAdmin && <ShieldCheck className="h-4 w-4" />}
                    {link.label}
                  </Link>
                );
              })}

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
