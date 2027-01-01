import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BadgeCheck,
  Car,
  CheckCircle2,
  CreditCard,
  ShieldAlert,
  ShieldCheck,
  Trash2,
  Truck,
  Users,
  XCircle,
} from 'lucide-react';
import { formatETB } from '../data/mockData';
import { DELIVERY_LIFECYCLE, SUPER_ADMIN_ACCOUNT, useApp } from '../context/AppContext';

type AdminTab = 'overview' | 'listings' | 'users' | 'payments' | 'deliveries';

export const AdminPage: React.FC = () => {
  const {
    lang,
    user,
    loginAsSuperAdmin,
    users,
    toggleUserVerified,
    toggleUserStatus,
    deleteUser,
    vehicles,
    updateVehicleStatus,
    deleteVehicle,
    orders,
    updateOrderPaymentStatus,
    shipments,
    advanceShipmentStatus,
  } = useApp();

  const [tab, setTab] = useState<AdminTab>('overview');

  const isAdmin = user?.role === 'admin';

  const stats = useMemo(() => {
    const sellers = users.filter((u) => u.role === 'dealer').length;
    const buyers = users.filter((u) => u.role === 'customer').length;
    const pendingCars = vehicles.filter((v) => v.listingStatus === 'Pending Review').length;
    const paidOrders = orders.filter((o) => o.paymentStatus === 'Paid (Sandbox)');
    const paidVolumeETB = paidOrders.reduce((sum, o) => sum + o.priceETB, 0);
    const activeDeliveries = shipments.filter((s) => s.status !== 'Delivered').length;
    return { sellers, buyers, pendingCars, paidCount: paidOrders.length, paidVolumeETB, activeDeliveries };
  }, [users, vehicles, orders, shipments]);

  if (!isAdmin) {
    return (
      <div className="flex min-h-[82vh] items-center justify-center bg-[#F8FAF9] px-4 pt-28 pb-20 dark:bg-[#060E0B]">
        <div className="max-w-md rounded-3xl border border-[#D4AF37]/30 bg-white p-8 text-center shadow-xl dark:bg-[#0B1714]">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#032B22] text-[#F5C451]">
            <ShieldAlert className="h-7 w-7" />
          </span>
          <h1 className="mt-5 font-display text-2xl font-bold text-[#032B22] dark:text-white">
            Super Admin Console
          </h1>
          <p className="mt-2 text-sm text-[#64748B] dark:text-white/65">
            This control center is restricted to Super Admin{' '}
            <strong className="text-[#032B22] dark:text-[#F5C451]">{SUPER_ADMIN_ACCOUNT.name}</strong>.
          </p>
          <button
            type="button"
            onClick={loginAsSuperAdmin}
            className="mt-6 w-full rounded-full bg-[#D4AF37] py-3 text-sm font-bold text-[#032B22] shadow-md transition hover:bg-[#F5C451]"
          >
            Sign In as {SUPER_ADMIN_ACCOUNT.name}
          </button>
          <Link
            to="/"
            className="mt-3 block text-xs font-semibold text-[#065F46] hover:underline dark:text-[#F5C451]"
          >
            Return to Homepage
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAF9] pt-28 pb-24 dark:bg-[#060E0B]">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Executive Header */}
        <div className="mb-8 flex flex-col justify-between gap-5 rounded-3xl bg-gradient-to-r from-[#032B22] via-[#063E31] to-[#08120F] p-7 text-white shadow-xl sm:flex-row sm:items-center sm:p-9">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-[#D4AF37]/50 bg-[#D4AF37]/15 font-display text-2xl font-extrabold text-[#F5C451]">
              MA
            </div>
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D4AF37]/20 px-3 py-0.5 text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#F5C451]">
                <ShieldCheck className="h-3.5 w-3.5" /> Super Administrator
              </span>
              <h1 className="mt-1.5 font-display text-2xl font-bold sm:text-3xl">
                {SUPER_ADMIN_ACCOUNT.name}
              </h1>
              <p className="text-xs text-white/70">
                {SUPER_ADMIN_ACCOUNT.email} · Full platform control over sellers, buyers, listings, payments & deliveries
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <Link
              to="/sell"
              className="rounded-full bg-[#D4AF37] px-5 py-2.5 text-xs font-bold text-[#032B22] transition hover:bg-[#F5C451]"
            >
              + Add Vehicle
            </Link>
            <Link
              to="/marketplace"
              className="rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-xs font-semibold text-white transition hover:border-[#D4AF37]"
            >
              View Live Main Site
            </Link>
          </div>
        </div>

        {/* KPI Grid */}
        <div className="mb-8 grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-6">
          {[
            { label: 'Total Cars', value: vehicles.length, icon: Car },
            { label: 'Pending Review', value: stats.pendingCars, icon: ShieldAlert },
            { label: 'Registered Sellers', value: stats.sellers, icon: BadgeCheck },
            { label: 'Registered Buyers', value: stats.buyers, icon: Users },
            { label: 'Paid Orders', value: stats.paidCount, icon: CreditCard },
            { label: 'Active Deliveries', value: stats.activeDeliveries, icon: Truck },
          ].map((k) => {
            const Icon = k.icon;
            return (
              <div
                key={k.label}
                className="luxury-card rounded-2xl border border-[#0A1613]/8 bg-white p-5 dark:border-white/10 dark:bg-[#0B1714]"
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

        {/* Navigation Tabs */}
        <div className="mb-6 flex gap-2 overflow-x-auto pb-2">
          {(
            [
              ['overview', 'Executive Overview'],
              ['listings', `Car Listings (${vehicles.length})`],
              ['users', `Sellers & Buyers (${users.length})`],
              ['payments', `Payments & Orders (${orders.length})`],
              ['deliveries', `Deliveries (${shipments.length})`],
            ] as [AdminTab, string][]
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`shrink-0 rounded-full px-5 py-2.5 text-xs font-semibold transition ${
                tab === id
                  ? 'bg-[#032B22] text-[#F5C451] shadow-md dark:bg-[#D4AF37] dark:text-[#032B22]'
                  : 'border border-[#0A1613]/10 bg-white text-[#64748B] hover:border-[#D4AF37] dark:border-white/10 dark:bg-[#0B1714] dark:text-white/75'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Tab Panels */}
        <div className="rounded-3xl border border-[#0A1613]/8 bg-white p-6 shadow-sm sm:p-8 dark:border-white/10 dark:bg-[#0B1714]">
          {tab === 'overview' && (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <div className="rounded-2xl border border-[#D4AF37]/25 bg-[#032B22] p-6 text-white">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#F5C451]">
                  Verified Paid Sales Volume (Sandbox)
                </p>
                <p className="mt-2 font-display text-4xl font-bold tabular-nums">
                  {formatETB(stats.paidVolumeETB, lang)}
                </p>
                <p className="mt-2 text-xs text-white/70">
                  Across {stats.paidCount} paid vehicle order(s). Use the Payments tab to verify bank transfers or issue refunds.
                </p>
              </div>
              <div className="rounded-2xl border border-[#0A1613]/10 p-6 dark:border-white/10">
                <h2 className="font-display text-lg font-bold text-[#032B22] dark:text-white">
                  Recent Platform Activity
                </h2>
                <ul className="mt-3 space-y-2 text-xs text-[#64748B] dark:text-white/70">
                  <li>• Every car submitted by a Seller appears immediately on the Main Page & Marketplace.</li>
                  <li>• Buyers can select Chapa, Telebirr, CBE Birr (Sandbox), or Bank Transfer to pay.</li>
                  <li>• Super Admin <strong>{SUPER_ADMIN_ACCOUNT.name}</strong> has full moderation over all users, cars, and payments.</li>
                  <li>• Production note: backend API + PostgreSQL + Argon2id auth required for multi-device sync.</li>
                </ul>
              </div>
            </div>
          )}

          {tab === 'listings' && (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[820px] text-left text-xs">
                <thead>
                  <tr className="border-b border-[#0A1613]/10 text-[#64748B] dark:border-white/10">
                    <th className="pb-3">Car & Image</th>
                    <th className="pb-3">Seller</th>
                    <th className="pb-3">Price (ETB)</th>
                    <th className="pb-3">Status</th>
                    <th className="pb-3 text-right">Moderation</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#0A1613]/8 dark:divide-white/10">
                  {vehicles.map((v) => (
                    <tr key={v.id}>
                      <td className="py-3.5 pr-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={v.image}
                            alt={v.name}
                            className="h-12 w-20 shrink-0 rounded-lg object-cover"
                          />
                          <div>
                            <Link
                              to={`/vehicle/${v.id}`}
                              className="font-display text-sm font-bold text-[#032B22] hover:underline dark:text-white"
                            >
                              {v.name}
                            </Link>
                            <p className="line-clamp-1 max-w-xs text-[11px] text-[#64748B]">
                              {v.description}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3.5">
                        <p className="font-semibold text-[#032B22] dark:text-white">{v.dealerName}</p>
                        <p className="text-[11px] text-[#64748B]">{v.location}</p>
                      </td>
                      <td className="py-3.5 font-display text-sm font-bold text-[#065F46] tabular-nums dark:text-[#F5C451]">
                        {formatETB(v.priceETB, lang)}
                      </td>
                      <td className="py-3.5">
                        <span
                          className={`rounded-full px-2.5 py-1 text-[10.5px] font-bold ${
                            v.listingStatus === 'Approved'
                              ? 'bg-[#10B981]/15 text-[#065F46] dark:text-[#10B981]'
                              : v.listingStatus === 'Sold'
                              ? 'bg-[#032B22] text-[#F5C451]'
                              : v.listingStatus === 'Rejected'
                              ? 'bg-[#DC2626]/15 text-[#DC2626]'
                              : 'bg-[#F59E0B]/20 text-[#B45309] dark:text-[#F5C451]'
                          }`}
                        >
                          {v.listingStatus ?? 'Approved'}
                        </span>
                      </td>
                      <td className="py-3.5 text-right space-x-1.5 whitespace-nowrap">
                        {v.listingStatus !== 'Approved' && (
                          <button
                            type="button"
                            onClick={() => updateVehicleStatus(v.id, 'Approved')}
                            className="inline-flex items-center gap-1 rounded-full bg-[#10B981]/15 px-3 py-1 font-semibold text-[#065F46] hover:bg-[#10B981] hover:text-white"
                          >
                            <CheckCircle2 className="h-3 w-3" /> Approve
                          </button>
                        )}
                        {v.listingStatus !== 'Sold' && (
                          <button
                            type="button"
                            onClick={() => updateVehicleStatus(v.id, 'Sold')}
                            className="rounded-full bg-[#032B22]/10 px-3 py-1 font-semibold text-[#032B22] dark:bg-white/10 dark:text-white"
                          >
                            Mark Sold
                          </button>
                        )}
                        {v.listingStatus !== 'Rejected' && (
                          <button
                            type="button"
                            onClick={() => updateVehicleStatus(v.id, 'Rejected')}
                            className="inline-flex items-center gap-1 rounded-full bg-[#F59E0B]/15 px-3 py-1 font-semibold text-[#B45309]"
                          >
                            <XCircle className="h-3 w-3" /> Reject
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => deleteVehicle(v.id)}
                          className="inline-flex items-center gap-1 rounded-full bg-[#DC2626]/10 px-3 py-1 font-semibold text-[#DC2626] hover:bg-[#DC2626] hover:text-white"
                        >
                          <Trash2 className="h-3 w-3" /> Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {tab === 'users' && (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[740px] text-left text-xs">
                <thead>
                  <tr className="border-b border-[#0A1613]/10 text-[#64748B] dark:border-white/10">
                    <th className="pb-3">Name</th>
                    <th className="pb-3">Email & Phone</th>
                    <th className="pb-3">Role</th>
                    <th className="pb-3">Status</th>
                    <th className="pb-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#0A1613]/8 dark:divide-white/10">
                  {users.map((u) => {
                    const isFounder = u.id === SUPER_ADMIN_ACCOUNT.id;
                    return (
                      <tr key={u.id}>
                        <td className="py-3.5 font-semibold text-[#032B22] dark:text-white">
                          <span className="inline-flex items-center gap-1.5">
                            {u.name}
                            {u.verified && <BadgeCheck className="h-4 w-4 text-[#10B981]" />}
                          </span>
                        </td>
                        <td className="py-3.5 text-[#64748B]">
                          <p>{u.email}</p>
                          <p className="text-[11px]">{u.phone}</p>
                        </td>
                        <td className="py-3.5">
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[10.5px] font-bold uppercase ${
                              u.role === 'admin'
                                ? 'bg-[#D4AF37]/25 text-[#032B22] dark:text-[#F5C451]'
                                : u.role === 'dealer'
                                ? 'bg-[#065F46]/15 text-[#065F46] dark:text-[#10B981]'
                                : 'bg-[#F1F5F4] text-[#64748B] dark:bg-white/10 dark:text-white/75'
                            }`}
                          >
                            {u.role === 'admin' ? 'Super Admin' : u.role === 'dealer' ? 'Seller' : 'Buyer'}
                          </span>
                        </td>
                        <td className="py-3.5">
                          <span
                            className={`font-semibold ${
                              u.status === 'Active' ? 'text-[#10B981]' : 'text-[#DC2626]'
                            }`}
                          >
                            {u.status}
                          </span>
                        </td>
                        <td className="py-3.5 text-right space-x-1.5">
                          {!isFounder && (
                            <>
                              <button
                                type="button"
                                onClick={() => toggleUserVerified(u.id)}
                                className="rounded-full bg-[#10B981]/15 px-3 py-1 font-semibold text-[#065F46]"
                              >
                                {u.verified ? 'Unverify' : 'Verify'}
                              </button>
                              <button
                                type="button"
                                onClick={() => toggleUserStatus(u.id)}
                                className="rounded-full bg-[#F59E0B]/15 px-3 py-1 font-semibold text-[#B45309]"
                              >
                                {u.status === 'Active' ? 'Suspend' : 'Activate'}
                              </button>
                              <button
                                type="button"
                                onClick={() => deleteUser(u.id)}
                                className="rounded-full bg-[#DC2626]/10 px-3 py-1 font-semibold text-[#DC2626]"
                              >
                                Remove
                              </button>
                            </>
                          )}
                          {isFounder && (
                            <span className="text-[11px] font-semibold text-[#D4AF37]">Protected Founder</span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          {tab === 'payments' && (
            orders.length === 0 ? (
              <p className="py-12 text-center text-sm text-[#64748B]">
                No buyer payments yet. Open any car in the Marketplace and click Pay & Confirm Order to test.
              </p>
            ) : (
              <div className="space-y-3">
                {orders.map((o) => (
                  <div
                    key={o.id}
                    className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#0A1613]/10 p-4 dark:border-white/10"
                  >
                    <div className="flex items-center gap-3">
                      <img src={o.vehicleImage} alt={o.vehicleName} className="h-14 w-20 rounded-xl object-cover" />
                      <div>
                        <p className="font-mono text-xs font-bold text-[#065F46] dark:text-[#F5C451]">
                          {o.id} · {o.transactionRef}
                        </p>
                        <p className="font-display text-sm font-bold text-[#032B22] dark:text-white">
                          {o.vehicleName}
                        </p>
                        <p className="text-xs text-[#64748B]">
                          Buyer: {o.buyerName} · Seller: {o.sellerName ?? 'AutoNexa Dealer'} · {o.paymentMethod}
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-display text-base font-bold text-[#032B22] tabular-nums dark:text-[#F5C451]">
                        {formatETB(o.priceETB, lang)}
                      </span>
                      <span
                        className={`rounded-full px-3 py-1 text-[11px] font-bold ${
                          o.paymentStatus === 'Paid (Sandbox)'
                            ? 'bg-[#10B981]/15 text-[#065F46] dark:text-[#10B981]'
                            : o.paymentStatus === 'Refunded'
                            ? 'bg-[#DC2626]/15 text-[#DC2626]'
                            : 'bg-[#F59E0B]/20 text-[#B45309]'
                        }`}
                      >
                        {o.paymentStatus}
                      </span>
                      {o.paymentStatus !== 'Paid (Sandbox)' && (
                        <button
                          type="button"
                          onClick={() => updateOrderPaymentStatus(o.id, 'Paid (Sandbox)')}
                          className="rounded-full bg-[#10B981] px-3 py-1 text-xs font-semibold text-white"
                        >
                          Verify Paid
                        </button>
                      )}
                      {o.paymentStatus !== 'Refunded' && (
                        <button
                          type="button"
                          onClick={() => updateOrderPaymentStatus(o.id, 'Refunded')}
                          className="rounded-full border border-[#DC2626] px-3 py-1 text-xs font-semibold text-[#DC2626]"
                        >
                          Refund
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
                  className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#0A1613]/10 p-4 dark:border-white/10"
                >
                  <div>
                    <p className="font-mono text-xs font-bold text-[#065F46] dark:text-[#F5C451]">
                      {s.trackingId}
                    </p>
                    <p className="font-semibold text-[#032B22] dark:text-white">{s.vehicle}</p>
                    <p className="text-xs text-[#64748B]">
                      {s.origin} → {s.destination} · {s.status} ({s.progressPct}%) · Stage{' '}
                      {DELIVERY_LIFECYCLE.indexOf(s.status) + 1}/{DELIVERY_LIFECYCLE.length}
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
        </div>
      </div>
    </div>
  );
};
