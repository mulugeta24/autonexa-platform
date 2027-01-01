import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BadgeCheck,
  CheckCircle2,
  Heart,
  MapPin,
  Scale,
  ShieldCheck,
  Trash2,
  X,
} from 'lucide-react';
import { formatETB } from '../data/mockData';
import { SUPER_ADMIN_ACCOUNT, useApp } from '../context/AppContext';

export const Modals: React.FC = () => {
  const {
    lang,
    activeVehicle,
    setActiveVehicle,
    favorites,
    toggleFavorite,
    compareIds,
    toggleCompare,
    clearCompare,
    compareDrawerOpen,
    setCompareDrawerOpen,
    authModalMode,
    setAuthModalMode,
    demoModalOpen,
    setDemoModalOpen,
    vehicles,
    registerUser,
    authenticateUser,
    loginAsSuperAdmin,
    toasts,
    notify,
  } = useApp();

  const [downPct, setDownPct] = useState(30);
  const [months, setMonths] = useState(48);
  const [authName, setAuthName] = useState('');
  const [authEmail, setAuthEmail] = useState('');
  const [authPhone, setAuthPhone] = useState('+251 ');
  const [authPassword, setAuthPassword] = useState('');
  const [authRole, setAuthRole] = useState<'customer' | 'dealer'>('customer');
  const [authError, setAuthError] = useState('');

  const comparedVehicles = vehicles.filter((v) => compareIds.includes(v.id));

  const calcMonthly = (price: number) => {
    const principal = price * (1 - downPct / 100);
    const annualRate = 0.16;
    const r = annualRate / 12;
    return Math.round((principal * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1));
  };

  return (
    <>
      {/* Vehicle Detail Modal */}
      <AnimatePresence>
        {activeVehicle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveVehicle(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#032B22]/70 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl bg-white shadow-2xl dark:bg-[#0A1C17]"
            >
              <div className="relative h-64 sm:h-80">
                <img
                  src={activeVehicle.image}
                  alt={activeVehicle.name}
                  className="h-full w-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setActiveVehicle(null)}
                  aria-label="Close details"
                  className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#032B22]/80 text-white hover:bg-[#032B22]"
                >
                  <X className="h-5 w-5" />
                </button>
                <div className="absolute bottom-4 left-4 flex flex-wrap gap-2">
                  <span className="rounded-full bg-[#032B22]/85 px-3 py-1 text-xs font-semibold text-[#F5C451] backdrop-blur">
                    {activeVehicle.condition}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-[#032B22]">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#10B981]" />
                    {activeVehicle.inspectionStatus} ({activeVehicle.inspectionScore}/100)
                  </span>
                </div>
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#032B22]/10 pb-5 dark:border-white/10">
                  <div>
                    <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#065F46] dark:text-[#10B981]">
                      <BadgeCheck className="h-4 w-4" />
                      {activeVehicle.dealerName} · Verified Dealer
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-bold text-[#032B22] sm:text-3xl dark:text-white">
                      {activeVehicle.name}
                    </h3>
                    <p className="mt-1 inline-flex items-center gap-1 text-sm text-[#64748B] dark:text-white/60">
                      <MapPin className="h-4 w-4 text-[#D4AF37]" />
                      {activeVehicle.location}
                    </p>
                  </div>
                  <div className="text-left sm:text-right">
                    <p className="text-xs uppercase tracking-wider text-[#64748B] dark:text-white/50">
                      Sample Listing Price
                    </p>
                    <p className="font-display text-3xl font-bold text-[#032B22] tabular-nums dark:text-[#F5C451]">
                      {formatETB(activeVehicle.priceETB, lang)}
                    </p>
                  </div>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-[#64748B] dark:text-white/70">
                  {activeVehicle.description}
                </p>

                {/* Technical Specs */}
                <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {[
                    { l: 'Year', v: activeVehicle.year },
                    { l: 'Mileage', v: `${activeVehicle.mileageKm.toLocaleString()} km` },
                    { l: 'Engine', v: activeVehicle.engine },
                    { l: 'Power', v: activeVehicle.horsepower },
                    { l: 'Fuel', v: activeVehicle.fuelType },
                    { l: 'Transmission', v: activeVehicle.transmission },
                    { l: 'Drivetrain', v: activeVehicle.drivetrain },
                    { l: 'Seats', v: `${activeVehicle.seats} Seats` },
                  ].map((s) => (
                    <div key={s.l} className="rounded-xl bg-[#F1F5F4] p-3 dark:bg-white/5">
                      <p className="text-[10.5px] uppercase tracking-wider text-[#64748B] dark:text-white/50">
                        {s.l}
                      </p>
                      <p className="mt-1 text-xs font-bold text-[#032B22] dark:text-white">{s.v}</p>
                    </div>
                  ))}
                </div>

                {/* Financing Estimate */}
                <div className="mt-6 rounded-2xl border border-[#D4AF37]/25 bg-[#032B22]/4 p-5 dark:bg-white/5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="font-display text-sm font-bold text-[#032B22] dark:text-white">
                      Illustrative Financing Estimate (Demo 16% APR)
                    </h4>
                    <span className="font-display text-lg font-bold text-[#065F46] tabular-nums dark:text-[#F5C451]">
                      {formatETB(calcMonthly(activeVehicle.priceETB), lang)} / mo
                    </span>
                  </div>
                  <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <label className="text-xs text-[#64748B] dark:text-white/70">
                      Down Payment: <strong className="text-[#032B22] dark:text-white">{downPct}%</strong>
                      <input
                        type="range"
                        min={20}
                        max={60}
                        step={5}
                        value={downPct}
                        onChange={(e) => setDownPct(Number(e.target.value))}
                        className="mt-1.5 w-full accent-[#065F46]"
                      />
                    </label>
                    <label className="text-xs text-[#64748B] dark:text-white/70">
                      Term: <strong className="text-[#032B22] dark:text-white">{months} months</strong>
                      <input
                        type="range"
                        min={12}
                        max={72}
                        step={12}
                        value={months}
                        onChange={(e) => setMonths(Number(e.target.value))}
                        className="mt-1.5 w-full accent-[#065F46]"
                      />
                    </label>
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      notify(`Purchase request initiated for ${activeVehicle.name} (Demo).`, 'success');
                      setActiveVehicle(null);
                    }}
                    className="rounded-full bg-[#032B22] px-6 py-3 text-sm font-semibold text-[#F5C451] hover:bg-[#065F46] hover:text-white"
                  >
                    Request Purchase
                  </button>
                  <button
                    type="button"
                    onClick={() => notify(`Test drive request drafted for ${activeVehicle.name}.`, 'info')}
                    className="rounded-full bg-[#D4AF37] px-6 py-3 text-sm font-bold text-[#032B22] hover:bg-[#F5C451]"
                  >
                    Book Test Drive
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleFavorite(activeVehicle.id, activeVehicle.name)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#032B22]/15 px-4 py-3 text-sm font-semibold text-[#032B22] dark:border-white/20 dark:text-white"
                  >
                    <Heart className={`h-4 w-4 ${favorites.includes(activeVehicle.id) ? 'fill-[#DC2626] text-[#DC2626]' : ''}`} />
                    Save
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleCompare(activeVehicle.id, activeVehicle.name)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#032B22]/15 px-4 py-3 text-sm font-semibold text-[#032B22] dark:border-white/20 dark:text-white"
                  >
                    <Scale className="h-4 w-4" />
                    Compare
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Comparison Drawer */}
      <AnimatePresence>
        {compareDrawerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCompareDrawerOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#032B22]/70 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[88vh] w-full max-w-5xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-8 dark:bg-[#0A1C17]"
            >
              <div className="mb-6 flex items-center justify-between border-b border-[#032B22]/10 pb-4 dark:border-white/10">
                <div>
                  <h3 className="font-display text-2xl font-bold text-[#032B22] dark:text-white">
                    Vehicle Comparison ({comparedVehicles.length}/4)
                  </h3>
                  <p className="text-xs text-[#64748B] dark:text-white/60">
                    Side-by-side specification overview using sample data.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  {comparedVehicles.length > 0 && (
                    <button
                      type="button"
                      onClick={clearCompare}
                      className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold text-[#DC2626] hover:bg-[#DC2626]/10"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Clear
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setCompareDrawerOpen(false)}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F1F5F4] text-[#032B22] dark:bg-white/10 dark:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {comparedVehicles.length === 0 ? (
                <p className="py-12 text-center text-sm text-[#64748B] dark:text-white/60">
                  Select the scale icon on up to 4 vehicle cards to compare them side by side.
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[600px] text-left text-sm">
                    <thead>
                      <tr>
                        <th className="w-36 pb-4 text-xs uppercase tracking-wider text-[#64748B]">
                          Specification
                        </th>
                        {comparedVehicles.map((v) => (
                          <th key={v.id} className="pb-4 pr-4 align-top">
                            <img
                              src={v.image}
                              alt={v.name}
                              className="mb-2 h-24 w-40 rounded-xl object-cover"
                            />
                            <p className="font-display text-sm font-bold text-[#032B22] dark:text-white">
                              {v.name}
                            </p>
                            <button
                              type="button"
                              onClick={() => toggleCompare(v.id, v.name)}
                              className="mt-1 text-[11px] font-medium text-[#DC2626] hover:underline"
                            >
                              Remove
                            </button>
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#032B22]/8 dark:divide-white/10">
                      {[
                        { label: 'Price (ETB)', render: (v: typeof comparedVehicles[0]) => <strong className="tabular-nums text-[#065F46] dark:text-[#F5C451]">{formatETB(v.priceETB, lang)}</strong> },
                        { label: 'Year', render: (v: typeof comparedVehicles[0]) => v.year },
                        { label: 'Mileage', render: (v: typeof comparedVehicles[0]) => `${v.mileageKm.toLocaleString()} km` },
                        { label: 'Fuel Type', render: (v: typeof comparedVehicles[0]) => v.fuelType },
                        { label: 'Transmission', render: (v: typeof comparedVehicles[0]) => v.transmission },
                        { label: 'Engine', render: (v: typeof comparedVehicles[0]) => v.engine },
                        { label: 'Inspection', render: (v: typeof comparedVehicles[0]) => `${v.inspectionScore}/100 (${v.inspectionStatus})` },
                        { label: 'Delivery', render: (v: typeof comparedVehicles[0]) => (v.deliveryAvailable ? 'Available Nationwide' : 'Showroom Pickup') },
                      ].map((row) => (
                        <tr key={row.label}>
                          <td className="py-3 text-xs font-semibold text-[#64748B] dark:text-white/55">
                            {row.label}
                          </td>
                          {comparedVehicles.map((v) => (
                            <td key={v.id} className="py-3 pr-4 text-xs text-[#101614] dark:text-white/85">
                              {row.render(v)}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Auth Modal */}
      <AnimatePresence>
        {authModalMode && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setAuthModalMode(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#032B22]/70 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-3xl bg-white p-7 shadow-2xl dark:bg-[#0A1C17]"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-display text-2xl font-bold text-[#032B22] dark:text-white">
                  {authModalMode === 'signin' ? 'Sign In to AutoNexa' : 'Create Your Account'}
                </h3>
                <button
                  type="button"
                  onClick={() => setAuthModalMode(null)}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F1F5F4] dark:bg-white/10"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-1.5 text-xs text-[#64748B] dark:text-white/60">
                {authModalMode === 'signup'
                  ? 'Register as a Car Seller (list & sell cars) or Buyer (compare & pay for cars).'
                  : 'Sign in with your Seller, Buyer, or Super Admin account.'}
              </p>
              {authError && (
                <div className="mt-3 rounded-xl bg-[#DC2626]/10 px-3.5 py-2 text-xs font-semibold text-[#DC2626]">
                  {authError}
                </div>
              )}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setAuthError('');
                  if (authModalMode === 'signup') {
                    const res = registerUser({
                      name: authName,
                      email: authEmail,
                      phone: authPhone,
                      password: authPassword,
                      role: authRole,
                    });
                    if (!res.ok) {
                      setAuthError(res.error ?? 'Registration failed.');
                      return;
                    }
                    setAuthModalMode(null);
                  } else {
                    const res = authenticateUser(authEmail, authPassword);
                    if (!res.ok) {
                      setAuthError(res.error ?? 'Sign in failed.');
                      return;
                    }
                    setAuthModalMode(null);
                  }
                }}
                className="mt-4 space-y-3"
              >
                {authModalMode === 'signup' && (
                  <>
                    <div className="grid grid-cols-2 gap-2 rounded-xl bg-[#F1F5F4] p-1 dark:bg-white/5">
                      <button
                        type="button"
                        onClick={() => setAuthRole('customer')}
                        className={`rounded-lg py-2 text-xs font-bold transition ${
                          authRole === 'customer'
                            ? 'bg-[#032B22] text-[#F5C451]'
                            : 'text-[#64748B]'
                        }`}
                      >
                        Car Buyer
                      </button>
                      <button
                        type="button"
                        onClick={() => setAuthRole('dealer')}
                        className={`rounded-lg py-2 text-xs font-bold transition ${
                          authRole === 'dealer'
                            ? 'bg-[#032B22] text-[#F5C451]'
                            : 'text-[#64748B]'
                        }`}
                      >
                        Car Seller
                      </button>
                    </div>
                    <input
                      required
                      type="text"
                      value={authName}
                      onChange={(e) => setAuthName(e.target.value)}
                      placeholder="Full Name or Dealership Name"
                      className="h-11 w-full rounded-xl border border-[#032B22]/15 bg-[#FAFAF7] px-4 text-sm outline-none focus:border-[#065F46] dark:border-white/15 dark:bg-[#071410] dark:text-white"
                    />
                    <input
                      required
                      type="tel"
                      value={authPhone}
                      onChange={(e) => setAuthPhone(e.target.value)}
                      placeholder="+251 9..."
                      className="h-11 w-full rounded-xl border border-[#032B22]/15 bg-[#FAFAF7] px-4 text-sm outline-none focus:border-[#065F46] dark:border-white/15 dark:bg-[#071410] dark:text-white"
                    />
                  </>
                )}
                <input
                  required
                  type="email"
                  value={authEmail}
                  onChange={(e) => setAuthEmail(e.target.value)}
                  placeholder="Email address"
                  className="h-11 w-full rounded-xl border border-[#032B22]/15 bg-[#FAFAF7] px-4 text-sm outline-none focus:border-[#065F46] dark:border-white/15 dark:bg-[#071410] dark:text-white"
                />
                <input
                  required
                  type="password"
                  value={authPassword}
                  onChange={(e) => setAuthPassword(e.target.value)}
                  placeholder="Password"
                  className="h-11 w-full rounded-xl border border-[#032B22]/15 bg-[#FAFAF7] px-4 text-sm outline-none focus:border-[#065F46] dark:border-white/15 dark:bg-[#071410] dark:text-white"
                />
                <button
                  type="submit"
                  className="h-11 w-full rounded-xl bg-[#032B22] text-sm font-semibold text-[#F5C451] hover:bg-[#065F46] hover:text-white"
                >
                  {authModalMode === 'signin' ? 'Sign In' : `Register as ${authRole === 'dealer' ? 'Seller' : 'Buyer'}`}
                </button>
              </form>
              <button
                type="button"
                onClick={() => {
                  loginAsSuperAdmin();
                  setAuthModalMode(null);
                }}
                className="mt-3 flex h-10 w-full items-center justify-center gap-1.5 rounded-xl border border-[#D4AF37]/40 bg-[#D4AF37]/10 text-xs font-bold text-[#032B22] transition hover:bg-[#D4AF37]/20 dark:text-[#F5C451]"
              >
                <ShieldCheck className="h-3.5 w-3.5 text-[#D4AF37]" />
                Super Admin Quick Access ({SUPER_ADMIN_ACCOUNT.name})
              </button>
              <p className="mt-4 text-center text-xs text-[#64748B]">
                {authModalMode === 'signin' ? "Don't have an account? " : 'Already have an account? '}
                <button
                  type="button"
                  onClick={() => setAuthModalMode(authModalMode === 'signin' ? 'signup' : 'signin')}
                  className="font-semibold text-[#065F46] hover:underline dark:text-[#F5C451]"
                >
                  {authModalMode === 'signin' ? 'Create Account' : 'Sign In'}
                </button>
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Platform Demo Modal */}
      <AnimatePresence>
        {demoModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDemoModalOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#032B22]/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl rounded-3xl bg-[#032B22] p-8 text-white shadow-2xl border border-[#D4AF37]/30"
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#F5C451]">
                    AutoNexa Architecture Preview
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-bold">
                    Multi-Phase Implementation Roadmap
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setDemoModalOpen(false)}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 hover:bg-white/20"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="mt-6 space-y-3 text-sm">
                {[
                  { p: 'Phase 1 (Active)', t: 'Design system, bilingual EN/AM homepage, hero carousel, intelligent search, featured listings, comparison & logistics preview.' },
                  { p: 'Phase 2', t: 'Dedicated marketplace, full vehicle detail pages, 7-step seller workflow & brand inventory pages.' },
                  { p: 'Phase 3', t: 'Node.js/NestJS API, PostgreSQL + Prisma ORM, Argon2id auth, RBAC & tenant isolation.' },
                  { p: 'Phase 4–6', t: 'Customer, Dealer, Fleet, Logistics & Admin portals + Chapa/Telebirr/CBE Birr sandbox + AI assistant.' },
                ].map((item) => (
                  <div key={item.p} className="rounded-xl bg-white/6 p-3.5 border border-white/10">
                    <p className="text-xs font-bold text-[#F5C451]">{item.p}</p>
                    <p className="mt-1 text-white/80">{item.t}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toast Notifications */}
      <div className="pointer-events-none fixed bottom-5 right-5 z-[60] flex flex-col gap-2">
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 24 }}
              className="pointer-events-auto flex items-center gap-2.5 rounded-2xl border border-[#D4AF37]/30 bg-[#032B22] px-4 py-3 text-xs font-medium text-white shadow-xl"
            >
              <CheckCircle2
                className={`h-4 w-4 shrink-0 ${
                  toast.type === 'warning' ? 'text-[#F59E0B]' : 'text-[#10B981]'
                }`}
              />
              <span>{toast.message}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </>
  );
};
