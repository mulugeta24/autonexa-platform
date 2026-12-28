import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, MapPin, Truck } from 'lucide-react';
import { ETHIOPIAN_LOCATIONS, formatETB } from '../data/mockData';
import { DELIVERY_LIFECYCLE, useApp } from '../context/AppContext';

export const DeliveryPage: React.FC = () => {
  const { lang, shipments, createShipment, advanceShipmentStatus } = useApp();

  const [vehicle, setVehicle] = useState('2024 Toyota RAV4 Hybrid');
  const [origin, setOrigin] = useState('Addis Ababa · Bole');
  const [destination, setDestination] = useState('Hawassa');
  const [method, setMethod] = useState<'Enclosed Carrier' | 'Open Flatbed'>('Enclosed Carrier');
  const [lookupId, setLookupId] = useState('');

  const estimatedCost = method === 'Enclosed Carrier' ? 32000 : 24500;

  const filteredShipments = lookupId.trim()
    ? shipments.filter((s) => s.trackingId.toLowerCase().includes(lookupId.trim().toLowerCase()))
    : shipments;

  const handleRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!vehicle.trim()) return;
    createShipment({
      vehicle: vehicle.trim(),
      origin,
      destination,
      method,
      estimatedCostETB: estimatedCost,
    });
    setVehicle('');
  };

  return (
    <div className="min-h-screen bg-[#FAFAF7] pt-28 pb-24 dark:bg-[#07110E]">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-[#065F46] dark:text-[#D4AF37]">
              <Truck className="h-3.5 w-3.5" /> AutoNexa Logistics Portal
            </span>
            <h1 className="mt-2 font-display text-3xl font-bold text-[#032B22] sm:text-4xl dark:text-white">
              Live Delivery Dispatch & Tracking
            </h1>
            <p className="mt-1.5 text-sm text-[#64748B]">
              Create real transport requests and advance shipment milestones live across the 7-stage lifecycle.
            </p>
          </div>
          <span className="rounded-full bg-[#F59E0B]/15 px-3 py-1 text-[11px] font-bold text-[#B45309] dark:text-[#F5C451]">
            Interactive Demo Simulation (Not live GPS)
          </span>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Request New Delivery */}
          <div className="lg:col-span-4">
            <form
              onSubmit={handleRequest}
              className="sticky top-28 space-y-4 rounded-3xl border border-[#032B22]/10 bg-white p-6 shadow-md dark:border-white/10 dark:bg-[#0A1C17]"
            >
              <h2 className="font-display text-lg font-bold text-[#032B22] dark:text-white">
                Request Vehicle Delivery
              </h2>
              <label className="block text-xs font-semibold text-[#64748B]">
                Vehicle Make & Model
                <input
                  required
                  type="text"
                  value={vehicle}
                  onChange={(e) => setVehicle(e.target.value)}
                  placeholder="e.g. 2024 Toyota Land Cruiser"
                  className="mt-1.5 h-11 w-full rounded-xl border border-[#032B22]/15 bg-[#FAFAF7] px-4 text-sm outline-none dark:border-white/15 dark:bg-[#071410] dark:text-white"
                />
              </label>
              <label className="block text-xs font-semibold text-[#64748B]">
                Pickup Location
                <select
                  value={origin}
                  onChange={(e) => setOrigin(e.target.value)}
                  className="mt-1.5 h-11 w-full rounded-xl border border-[#032B22]/15 bg-[#FAFAF7] px-3 text-sm dark:border-white/15 dark:bg-[#071410] dark:text-white"
                >
                  {ETHIOPIAN_LOCATIONS.filter((l) => l !== 'All Locations').map((l) => (
                    <option key={l} value={l}>{l}</option>
                  ))}
                </select>
              </label>
              <label className="block text-xs font-semibold text-[#64748B]">
                Destination
                <select
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  className="mt-1.5 h-11 w-full rounded-xl border border-[#032B22]/15 bg-[#FAFAF7] px-3 text-sm dark:border-white/15 dark:bg-[#071410] dark:text-white"
                >
                  {ETHIOPIAN_LOCATIONS.filter((l) => l !== 'All Locations').map((l) => (
                    <option key={l} value={l}>{l}</option>
                  ))}
                </select>
              </label>
              <label className="block text-xs font-semibold text-[#64748B]">
                Carrier Method
                <select
                  value={method}
                  onChange={(e) => setMethod(e.target.value as 'Enclosed Carrier' | 'Open Flatbed')}
                  className="mt-1.5 h-11 w-full rounded-xl border border-[#032B22]/15 bg-[#FAFAF7] px-3 text-sm dark:border-white/15 dark:bg-[#071410] dark:text-white"
                >
                  <option value="Enclosed Carrier">Enclosed Carrier</option>
                  <option value="Open Flatbed">Open Flatbed</option>
                </select>
              </label>
              <div className="rounded-xl bg-[#F1F5F4] p-3.5 text-xs dark:bg-white/5">
                <span className="text-[#64748B]">Estimated Demo Cost:</span>{' '}
                <strong className="font-display text-base text-[#032B22] tabular-nums dark:text-[#F5C451]">
                  {formatETB(estimatedCost, lang)}
                </strong>
              </div>
              <button
                type="submit"
                className="w-full rounded-xl bg-[#D4AF37] py-3 text-sm font-bold text-[#032B22] transition hover:bg-[#F5C451]"
              >
                Create Shipment
              </button>
            </form>
          </div>

          {/* Active Shipments List */}
          <div className="lg:col-span-8 space-y-5">
            <input
              type="text"
              value={lookupId}
              onChange={(e) => setLookupId(e.target.value)}
              placeholder="Filter by Tracking ID (e.g. ANX-DEL-2026-4812)..."
              className="h-12 w-full rounded-2xl border border-[#032B22]/12 bg-white px-5 font-mono text-sm outline-none focus:border-[#065F46] dark:border-white/15 dark:bg-[#0A1C17] dark:text-white"
            />

            {filteredShipments.map((s) => {
              const stepIdx = DELIVERY_LIFECYCLE.indexOf(s.status);
              const isDone = s.status === 'Delivered';

              return (
                <div
                  key={s.trackingId}
                  className="rounded-3xl border border-[#032B22]/10 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-[#0A1C17]"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#032B22]/8 pb-4 dark:border-white/10">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-[#065F46] dark:text-[#F5C451]">
                          {s.trackingId}
                        </span>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                            isDone
                              ? 'bg-[#10B981]/15 text-[#065F46] dark:text-[#10B981]'
                              : 'bg-[#D4AF37]/20 text-[#032B22] dark:text-[#F5C451]'
                          }`}
                        >
                          {s.status}
                        </span>
                      </div>
                      <h3 className="mt-1 font-display text-lg font-bold text-[#032B22] dark:text-white">
                        {s.vehicle}
                      </h3>
                      <p className="mt-0.5 text-xs text-[#64748B]">
                        <MapPin className="mr-1 inline h-3.5 w-3.5 text-[#D4AF37]" />
                        {s.origin} → {s.destination} · {s.method}
                      </p>
                    </div>

                    {!isDone ? (
                      <button
                        type="button"
                        onClick={() => advanceShipmentStatus(s.trackingId)}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#032B22] px-4 py-2 text-xs font-semibold text-[#F5C451] transition hover:bg-[#065F46] hover:text-white"
                      >
                        Advance Status <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-[#10B981]">
                        <CheckCircle2 className="h-4 w-4" /> Completed
                      </span>
                    )}
                  </div>

                  {/* Lifecycle bar */}
                  <div className="mt-4">
                    <div className="mb-2 flex justify-between text-[11px] font-semibold text-[#64748B] tabular-nums">
                      <span>{s.carrier} · {s.driver}</span>
                      <span className="text-[#065F46] dark:text-[#F5C451]">{s.progressPct}%</span>
                    </div>
                    <div className="h-2.5 overflow-hidden rounded-full bg-[#032B22]/10 dark:bg-white/10">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#065F46] to-[#D4AF37] transition-all duration-500"
                        style={{ width: `${s.progressPct}%` }}
                      />
                    </div>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {DELIVERY_LIFECYCLE.map((st, idx) => (
                        <span
                          key={st}
                          className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                            idx <= stepIdx
                              ? 'bg-[#10B981]/15 text-[#065F46] dark:text-[#10B981]'
                              : 'bg-[#F1F5F4] text-[#64748B] dark:bg-white/5 dark:text-white/40'
                          }`}
                        >
                          {idx + 1}. {st}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
