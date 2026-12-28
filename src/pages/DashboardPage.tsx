import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  Heart,
  Layers,
  RotateCcw,
  ShoppingBag,
  Trash2,
  Truck,
  Calendar,
} from 'lucide-react';
import { formatETB } from '../data/mockData';
import { useApp } from '../context/AppContext';
import { UserRole } from '../types';

type Tab = 'overview' | 'listings' | 'orders' | 'testdrives' | 'deliveries' | 'saved';

export const DashboardPage: React.FC = () => {
  const {
    lang,
    user,
    switchRole,
    vehicles,
    updateVehicleStatus,
    deleteVehicle,
    orders,
    updateOrderStatus,
    testDrives,
    updateTestDriveStatus,
    shipments,
    advanceShipmentStatus,
    favorites,
    resetDemoData,
  } = useApp();

  const [tab, setTab] = useState<Tab>('overview');
  const activeRole: UserRole = user?.role ?? 'customer';
  const savedVehicles = vehicles.filter((v) => favorites.includes(v.id));

  const kpis = [
    { label: 'Active Listings', value: vehicles.length, icon: Layers },
    { label: 'Purchase Requests', value: orders.length, icon: ShoppingBag },
    { label: 'Test Drive Bookings', value: testDrives.length, icon: Calendar },
    { label: 'Tracked Deliveries', value: shipments.length, icon: Truck },
    { label: 'Saved Vehicles', value: savedVehicles.length, icon: Heart },
  ];

  return (
    <div className="min-h-screen bg-[#FAFAF7] pt-28 pb-24 dark:bg-[#07110E]">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Header & Role Switcher */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#065F46] dark:text-[#D4AF37]">
              Live Dynamic Portal · {activeRole.toUpperCase()} View
            </span>
            <h1 className="mt-2 font-display text-3xl font-bold text-[#032B22] sm:text-4xl dark:text-white">
              {user ? `Welcome, ${user.name}` : 'AutoNexa Workspace'}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(['customer', 'dealer', 'admin'] as UserRole[]).map((role) => (
              <button
                key={role}
                type="button"
                onClick={() => switchRole(role)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold capitalize transition ${
                  activeRole === role
                    ? 'bg-[#032B22] text-[#F5C451] dark:bg-[#D4AF37] dark:text-[#032B22]'
                    : 'border border-[#032B22]/15 bg-white text-[#64748B] dark:bg-white/5 dark:text-white/75'
                }`}
              >
                {role}
              </button>
            ))}
            <button
              type="button"
              onClick={resetDemoData}
              className="inline-flex items-center gap-1 rounded-full border border-[#DC2626]/30 px-3.5 py-1.5 text-xs font-semibold text-[#DC2626] hover:bg-[#DC2626]/10"
            >
              <RotateCcw className="h-3 w-3" /> Reset Data
            </button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {kpis.map((k) => {
            const Icon = k.icon;
            return (
              <div
                key={k.label}
                className="rounded-2xl border border-[#032B22]/8 bg-white p-5 dark:border-white/10 dark:bg-[#0A1C17]"
              >
                <Icon className="h-5 w-5 text-[#D4AF37]" />
                <p className="mt-3 font-display text-3xl font-bold text-[#032B22] tabular-nums dark:text-white">
                  {k.value}
                </p>
                <p className="mt-0.5 text-xs text-[#64748B]">{k.label}</p>
              </div>
            );
          })}
        </div>

        {/* Tabs */}
        <div className="mb-6 flex gap-2 overflow-x-auto pb-2">
          {(
            [
              ['overview', 'Overview'],
              ['listings', `Listings (${vehicles.length})`],
              ['orders', `Orders (${orders.length})`],
              ['testdrives', `Test Drives (${testDrives.length})`],
              ['deliveries', `Deliveries (${shipments.length})`],
              ['saved', `Saved (${savedVehicles.length})`],
            ] as [Tab, string][]
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition ${
                tab === id
                  ? 'bg-[#065F46] text-white dark:bg-[#D4AF37] dark:text-[#032B22]'
                  : 'border border-[#032B22]/10 bg-white text-[#64748B] dark:border-white/10 dark:bg-white/5 dark:text-white/70'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Tab Panels */}
        <div className="rounded-3xl border border-[#032B22]/10 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-[#0A1C17]">
          {tab === 'overview' && (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              <Link
                to="/marketplace"
                className="rounded-2xl border border-[#032B22]/10 p-5 transition hover:border-[#D4AF37]"
              >
                <h3 className="font-display text-lg font-bold text-[#032B22] dark:text-white">
                  Browse Marketplace →
                </h3>
                <p className="mt-1 text-xs text-[#64748B]">
                  Filter live inventory, compare vehicles, and submit purchase requests.
                </p>
              </Link>
              <Link
                to="/sell"
                className="rounded-2xl border border-[#032B22]/10 p-5 transition hover:border-[#D4AF37]"
              >
                <h3 className="font-display text-lg font-bold text-[#032B22] dark:text-white">
                  Sell a Vehicle →
                </h3>
                <p className="mt-1 text-xs text-[#64748B]">
                  Launch the 7-step listing wizard to add a new live vehicle immediately.
                </p>
              </Link>
              <Link
                to="/delivery"
                className="rounded-2xl border border-[#032B22]/10 p-5 transition hover:border-[#D4AF37]"
              >
                <h3 className="font-display text-lg font-bold text-[#032B22] dark:text-white">
                  Manage Deliveries →
                </h3>
                <p className="mt-1 text-xs text-[#64748B]">
                  Create shipments and advance status steps in AutoNexa Logistics.
                </p>
              </Link>
            </div>
          )}

          {tab === 'listings' && (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-left text-xs">
                <thead>
                  <tr className="border-b border-[#032B22]/10 text-[#64748B] dark:border-white/10">
                    <th className="pb-3">Vehicle</th>
                    <th className="pb-3">Price (ETB)</th>
                    <th className="pb-3">Status</th>
                    <th className="pb-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#032B22]/8 dark:divide-white/10">
                  {vehicles.map((v) => (
                    <tr key={v.id}>
                      <td className="py-3 font-semibold text-[#032B22] dark:text-white">
                        <Link to={`/vehicle/${v.id}`} className="hover:underline">{v.name}</Link>
                        {v.isUserSubmitted && (
                          <span className="ml-2 rounded-full bg-[#D4AF37]/20 px-2 py-0.5 text-[10px] text-[#032B22] dark:text-[#F5C451]">
                            User Added
                          </span>
                        )}
                      </td>
                      <td className="py-3 tabular-nums">{formatETB(v.priceETB, lang)}</td>
                      <td className="py-3">
                        <span className="rounded-full bg-[#10B981]/15 px-2.5 py-0.5 font-semibold text-[#065F46] dark:text-[#10B981]">
                          {v.listingStatus ?? 'Approved'}
                        </span>
                      </td>
                      <td className="py-3 text-right space-x-2">
                        {v.listingStatus !== 'Approved' && (
                          <button
                            type="button"
                            onClick={() => updateVehicleStatus(v.id, 'Approved')}
                            className="inline-flex items-center gap-1 rounded-full bg-[#10B981]/15 px-2.5 py-1 font-semibold text-[#065F46]"
                          >
                            <CheckCircle2 className="h-3 w-3" /> Approve
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => deleteVehicle(v.id)}
                          className="inline-flex items-center gap-1 rounded-full bg-[#DC2626]/10 px-2.5 py-1 font-semibold text-[#DC2626]"
                        >
                          <Trash2 className="h-3 w-3" /> Remove
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {tab === 'orders' && (
            orders.length === 0 ? (
              <p className="py-10 text-center text-sm text-[#64748B]">
                No purchase requests yet. Open any vehicle in the Marketplace to submit a live order!
              </p>
            ) : (
              <div className="space-y-3">
                {orders.map((o) => (
                  <div
                    key={o.id}
                    className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#032B22]/8 p-4 dark:border-white/10"
                  >
                    <div>
                      <p className="font-mono text-xs font-bold text-[#065F46] dark:text-[#F5C451]">{o.id}</p>
                      <p className="font-semibold text-[#032B22] dark:text-white">{o.vehicleName}</p>
                      <p className="text-xs text-[#64748B]">
                        {o.buyerName} · {o.paymentMethod} · {formatETB(o.priceETB, lang)}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="rounded-full bg-[#D4AF37]/20 px-3 py-1 text-xs font-bold text-[#032B22] dark:text-[#F5C451]">
                        {o.status}
                      </span>
                      {o.status === 'Pending Review' && (
                        <>
                          <button
                            type="button"
                            onClick={() => updateOrderStatus(o.id, 'Confirmed')}
                            className="rounded-full bg-[#10B981] px-3 py-1 text-xs font-semibold text-white"
                          >
                            Confirm
                          </button>
                          <button
                            type="button"
                            onClick={() => updateOrderStatus(o.id, 'Cancelled')}
                            className="rounded-full border border-[#DC2626] px-3 py-1 text-xs font-semibold text-[#DC2626]"
                          >
                            Cancel
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )
          )}

          {tab === 'testdrives' && (
            testDrives.length === 0 ? (
              <p className="py-10 text-center text-sm text-[#64748B]">
                No test drive bookings yet. Book one from the Homepage search or any vehicle page.
              </p>
            ) : (
              <div className="space-y-3">
                {testDrives.map((td) => (
                  <div
                    key={td.id}
                    className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#032B22]/8 p-4 dark:border-white/10"
                  >
                    <div>
                      <p className="font-mono text-xs font-bold text-[#065F46] dark:text-[#F5C451]">{td.id}</p>
                      <p className="font-semibold text-[#032B22] dark:text-white">{td.vehicleName}</p>
                      <p className="text-xs text-[#64748B]">
                        {td.preferredDate} · {td.showroom} · {td.customerName}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="rounded-full bg-[#065F46]/12 px-3 py-1 text-xs font-bold text-[#065F46] dark:text-[#F5C451]">
                        {td.status}
                      </span>
                      {td.status === 'Scheduled' && (
                        <button
                          type="button"
                          onClick={() => updateTestDriveStatus(td.id, 'Completed')}
                          className="rounded-full bg-[#032B22] px-3 py-1 text-xs font-semibold text-white"
                        >
                          Mark Completed
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )
          )}

          {tab === 'deliveries' && (
            <div className="space-y-3">
              {shipments.map((s) => (
                <div
                  key={s.trackingId}
                  className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#032B22]/8 p-4 dark:border-white/10"
                >
                  <div>
                    <p className="font-mono text-xs font-bold text-[#065F46] dark:text-[#F5C451]">{s.trackingId}</p>
                    <p className="font-semibold text-[#032B22] dark:text-white">{s.vehicle}</p>
                    <p className="text-xs text-[#64748B]">
                      {s.origin} → {s.destination} · {s.status} ({s.progressPct}%)
                    </p>
                  </div>
                  {s.status !== 'Delivered' && (
                    <button
                      type="button"
                      onClick={() => advanceShipmentStatus(s.trackingId)}
                      className="rounded-full bg-[#032B22] px-4 py-1.5 text-xs font-semibold text-[#F5C451]"
                    >
                      Advance Status →
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}

          {tab === 'saved' && (
            savedVehicles.length === 0 ? (
              <p className="py-10 text-center text-sm text-[#64748B]">No saved vehicles yet.</p>
            ) : (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {savedVehicles.map((v) => (
                  <Link
                    key={v.id}
                    to={`/vehicle/${v.id}`}
                    className="overflow-hidden rounded-2xl border border-[#032B22]/10 dark:border-white/10"
                  >
                    <img src={v.image} alt={v.name} className="aspect-[16/10] w-full object-cover" />
                    <div className="p-3.5">
                      <p className="font-display text-sm font-bold text-[#032B22] dark:text-white">{v.name}</p>
                      <p className="text-xs font-semibold text-[#065F46] tabular-nums dark:text-[#F5C451]">
                        {formatETB(v.priceETB, lang)}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
};
