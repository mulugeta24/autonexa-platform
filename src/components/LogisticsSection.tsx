import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, ClipboardCheck, MapPin, Navigation, Shield, Truck } from 'lucide-react';
import { formatETB } from '../data/mockData';
import { useApp } from '../context/AppContext';

const LIFECYCLE_STEPS = [
  'Requested',
  'Confirmed',
  'Assigned',
  'Vehicle Collected',
  'In Transit',
  'Arrived',
  'Delivered',
];

const ROUTES = [
  { id: 'add-haw', label: 'Addis Ababa → Hawassa', km: 275, days: '1 Day', cost: 28500 },
  { id: 'add-bdr', label: 'Addis Ababa → Bahir Dar', km: 565, days: '2 Days', cost: 52000 },
  { id: 'mod-add', label: 'Modjo Dry Port → Addis Ababa', km: 72, days: 'Same Day', cost: 14500 },
  { id: 'add-drd', label: 'Addis Ababa → Dire Dawa', km: 515, days: '2 Days', cost: 48500 },
];

export const LogisticsSection: React.FC = () => {
  const navigate = useNavigate();
  const { lang, t, shipments, createShipment } = useApp();
  const [selectedRoute, setSelectedRoute] = useState(ROUTES[0]);
  const [transportType, setTransportType] = useState<'enclosed' | 'flatbed'>('enclosed');
  const activeShipment = shipments[0];

  const estimatedCost = transportType === 'enclosed' ? selectedRoute.cost : Math.round(selectedRoute.cost * 0.8);

  return (
    <section
      id="logistics"
      className="relative overflow-hidden bg-gradient-to-br from-[#080C0B] via-[#0B1613] to-[#070B0A] py-24 text-white sm:py-28"
    >
      <div className="pointer-events-none absolute -right-40 top-10 h-96 w-96 rounded-full bg-[#E2B857]/12 blur-3xl" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-[#057A55]/18 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left Narrative */}
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/35 bg-[#D4AF37]/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-[#F5C451]">
              <Truck className="h-3.5 w-3.5" />
              {t('deliveryEyebrow')}
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              {t('deliveryTitle')}
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/75">
              Selling or buying across cities shouldn’t be risky. AutoNexa Logistics moves single cars
              and corporate fleets safely from Addis Ababa and Modjo Dry Port to any major city —
              backed by enclosed carriers, photo condition logs, and digital handover confirmation.
            </p>

            {/* 7-Stage Lifecycle */}
            <div className="mt-8">
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F5C451]">
                Standardized 7-Stage Delivery Lifecycle
              </p>
              <div className="flex flex-wrap gap-2">
                {LIFECYCLE_STEPS.map((step, i) => {
                  const done = i <= 4;
                  return (
                    <span
                      key={step}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium ${
                        done
                          ? 'border-[#10B981]/50 bg-[#10B981]/15 text-white'
                          : 'border-white/15 bg-white/5 text-white/60'
                      }`}
                    >
                      <span className="text-[10px] font-bold text-[#F5C451] tabular-nums">
                        {i + 1}
                      </span>
                      {step}
                    </span>
                  );
                })}
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {[
                { icon: Shield, title: 'Transit Inspection', desc: 'Photo documentation at pickup & drop-off' },
                { icon: Navigation, title: 'Carrier Assignment', desc: 'Verified drivers & scheduled corridors' },
                { icon: ClipboardCheck, title: 'Digital POD', desc: 'Electronic receipt & handover logs' },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <Icon className="h-5 w-5 text-[#F5C451]" />
                    <p className="mt-2.5 text-sm font-semibold text-white">{item.title}</p>
                    <p className="mt-1 text-xs text-white/60">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Interactive Demo Estimator */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-[#D4AF37]/25 bg-white/8 p-6 backdrop-blur-xl sm:p-8">
              <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <h3 className="font-display text-xl font-bold text-white">
                    Get an Instant Delivery Quote
                  </h3>
                  <p className="text-xs text-white/60">
                    Choose your route & carrier type — schedule pickup in under a minute.
                  </p>
                </div>
                <span className="rounded-full bg-[#10B981]/20 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#10B981]">
                  Live Dispatch
                </span>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-white/75">
                    Select Delivery Corridor
                  </label>
                  <select
                    value={selectedRoute.id}
                    onChange={(e) => {
                      const found = ROUTES.find((r) => r.id === e.target.value);
                      if (found) setSelectedRoute(found);
                    }}
                    className="h-12 w-full rounded-xl border border-white/15 bg-[#032B22] px-4 text-sm text-white outline-none focus:border-[#D4AF37]"
                  >
                    {ROUTES.map((r) => (
                      <option key={r.id} value={r.id}>
                        {r.label} ({r.km} km)
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setTransportType('enclosed')}
                    className={`rounded-xl border p-3.5 text-left transition ${
                      transportType === 'enclosed'
                        ? 'border-[#D4AF37] bg-[#D4AF37]/15 text-white'
                        : 'border-white/12 bg-white/5 text-white/70 hover:bg-white/10'
                    }`}
                  >
                    <p className="text-xs font-bold">Enclosed Carrier</p>
                    <p className="mt-0.5 text-[11px] opacity-75">Maximum luxury protection</p>
                  </button>
                  <button
                    type="button"
                    onClick={() => setTransportType('flatbed')}
                    className={`rounded-xl border p-3.5 text-left transition ${
                      transportType === 'flatbed'
                        ? 'border-[#D4AF37] bg-[#D4AF37]/15 text-white'
                        : 'border-white/12 bg-white/5 text-white/70 hover:bg-white/10'
                    }`}
                  >
                    <p className="text-xs font-bold">Open Flatbed</p>
                    <p className="mt-0.5 text-[11px] opacity-75">Standard cost-efficient haul</p>
                  </button>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#032B22]/90 p-5 border border-[#D4AF37]/20">
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-white/60">
                      Estimated Demo Cost
                    </p>
                    <p className="mt-1 font-display text-2xl font-bold text-[#F5C451] tabular-nums">
                      {formatETB(estimatedCost, lang)}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[11px] uppercase tracking-wider text-white/60">
                      Est. Transit Time
                    </p>
                    <p className="mt-1 text-base font-semibold text-white">{selectedRoute.days}</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const [origin, destination] = selectedRoute.label.split(' → ');
                    createShipment({
                      vehicle: 'Custom Vehicle Transport',
                      origin,
                      destination,
                      method: transportType === 'enclosed' ? 'Enclosed Carrier' : 'Open Flatbed',
                      estimatedCostETB: estimatedCost,
                    });
                    navigate('/delivery');
                  }}
                  className="w-full rounded-xl bg-[#D4AF37] py-3.5 text-sm font-bold text-[#032B22] transition hover:bg-[#F5C451]"
                >
                  Request Vehicle Transport Quote
                </button>
              </div>

              {/* Active Demo Tracking Card */}
              <div className="mt-5 flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-xs">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#10B981]" />
                  <div>
                    <p className="font-mono font-bold text-white">{activeShipment.trackingId}</p>
                    <p className="text-white/60">
                      <MapPin className="mr-1 inline h-3 w-3 text-[#D4AF37]" />
                      {activeShipment.origin} → {activeShipment.destination}
                    </p>
                  </div>
                </div>
                <span className="rounded-full bg-[#10B981]/20 px-2.5 py-0.5 font-semibold text-[#10B981]">
                  {activeShipment.status}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
