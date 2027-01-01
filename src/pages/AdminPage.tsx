import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  BadgeCheck,
  BarChart3,
  Camera,
  Car,
  CheckCircle2,
  CreditCard,
  Search,
  Settings,
  ShieldAlert,
  ShieldCheck,
  Trash2,
  Truck,
  UserPlus,
  Users,
  XCircle,
} from 'lucide-react';
import { formatETB } from '../data/mockData';
import { DELIVERY_LIFECYCLE, SUPER_ADMIN_ACCOUNT, useApp } from '../context/AppContext';

type AdminTab =
  | 'analytics'
  | 'listings'
  | 'users'
  | 'payments'
  | 'deliveries'
  | 'audit'
  | 'settings';

const ADMIN_AVATAR_KEY = 'autonexa_super_admin_avatar';

const RESPONSIBILITIES = [
  'Approve, reject, feature, or remove vehicle listings from all sellers',
  'Verify, suspend, activate, or create buyer & seller accounts',
  'Monitor payments (Chapa, Telebirr, CBE Birr, Bank Transfer) & issue refunds',
  'Oversee nationwide vehicle deliveries across the 7-stage lifecycle',
  'Track platform KPIs, inventory valuation, category demand & revenue analytics',
  'Review platform audit activity & configure commission / approval policies',
];

export const AdminPage: React.FC = () => {
  const {
    lang,
    user,
    authenticateUser,
    loginAsSuperAdmin,
    users,
    registerUser,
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
    notifications,
    notify,
  } = useApp();

  const [tab, setTab] = useState<AdminTab>('analytics');
  const [adminAvatar, setAdminAvatar] = useState<string>(() => {
    try {
      return localStorage.getItem(ADMIN_AVATAR_KEY) || '';
    } catch {
      return '';
    }
  });

  // Filters
  const [userSearch, setUserSearch] = useState('');
  const [userRoleFilter, setUserRoleFilter] = useState<'all' | 'dealer' | 'customer' | 'admin'>('all');
  const [carSearch, setCarSearch] = useState('');

  // Admin Login Form (when unauthenticated)
  const [adminEmailInput, setAdminEmailInput] = useState('');
  const [adminPassInput, setAdminPassInput] = useState('');
  const [adminLoginError, setAdminLoginError] = useState('');

  // Quick Add User form
  const [showAddUser, setShowAddUser] = useState(false);
  const [newName, setNewName] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newPhone, setNewPhone] = useState('+251 ');
  const [newRole, setNewRole] = useState<'customer' | 'dealer'>('dealer');

  // Configurable platform settings (local state)
  const [commissionPct, setCommissionPct] = useState(3.5);
  const [autoApproveListings, setAutoApproveListings] = useState(true);
  const [maintenanceMode, setMaintenanceMode] = useState(false);

  const isAdmin = user?.role === 'admin';

  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      notify('Please choose an image under 2MB.', 'warning');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setAdminAvatar(reader.result);
        localStorage.setItem(ADMIN_AVATAR_KEY, reader.result);
        notify('Super Admin profile photo updated!', 'success');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleCreateUser = (e: React.FormEvent) => {
    e.preventDefault();
    const res = registerUser({
      name: newName,
      email: newEmail,
      phone: newPhone,
      password: 'TempPassword123!',
      role: newRole,
    });
    if (!res.ok) {
      notify(res.error ?? 'Could not add user.', 'warning');
      return;
    }
    // Keep Mulugeta Ababi signed in as Super Admin
    loginAsSuperAdmin();
    setNewName('');
    setNewEmail('');
    setNewPhone('+251 ');
    setShowAddUser(false);
    notify(`Added ${newRole === 'dealer' ? 'Seller' : 'Buyer'} account successfully.`, 'success');
  };

  const analytics = useMemo(() => {
    const sellers = users.filter((u) => u.role === 'dealer').length;
    const buyers = users.filter((u) => u.role === 'customer').length;
    const verifiedUsers = users.filter((u) => u.verified).length;
    const suspendedUsers = users.filter((u) => u.status === 'Suspended').length;

    const approvedCars = vehicles.filter((v) => (v.listingStatus ?? 'Approved') === 'Approved').length;
    const pendingCars = vehicles.filter((v) => v.listingStatus === 'Pending Review').length;
    const soldCars = vehicles.filter((v) => v.listingStatus === 'Sold').length;
    const rejectedCars = vehicles.filter((v) => v.listingStatus === 'Rejected').length;

    const totalInventoryValue = vehicles.reduce((sum, v) => sum + v.priceETB, 0);
    const paidOrders = orders.filter((o) => o.paymentStatus === 'Paid (Sandbox)');
    const paidVolumeETB = paidOrders.reduce((sum, o) => sum + o.priceETB, 0);
    const activeDeliveries = shipments.filter((s) => s.status !== 'Delivered').length;
    const deliveredCount = shipments.filter((s) => s.status === 'Delivered').length;

    // Category distribution
    const catMap: Record<string, number> = {};
    vehicles.forEach((v) => {
      v.category.forEach((c) => {
        catMap[c] = (catMap[c] ?? 0) + 1;
      });
    });
    const byCategory = Object.entries(catMap)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8);

    // Brand distribution
    const brandMap: Record<string, number> = {};
    vehicles.forEach((v) => {
      brandMap[v.brand] = (brandMap[v.brand] ?? 0) + 1;
    });
    const byBrand = Object.entries(brandMap)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6);

    // Payment method distribution
    const payMap: Record<string, number> = {};
    orders.forEach((o) => {
      payMap[o.paymentMethod] = (payMap[o.paymentMethod] ?? 0) + 1;
    });

    return {
      sellers,
      buyers,
      verifiedUsers,
      suspendedUsers,
      approvedCars,
      pendingCars,
      soldCars,
      rejectedCars,
      totalInventoryValue,
      paidCount: paidOrders.length,
      paidVolumeETB,
      activeDeliveries,
      deliveredCount,
      byCategory,
      byBrand,
      byPayment: Object.entries(payMap),
      estCommissionETB: Math.round(paidVolumeETB * (commissionPct / 100)),
    };
  }, [users, vehicles, orders, shipments, commissionPct]);

  const filteredUsers = useMemo(() => {
    const q = userSearch.trim().toLowerCase();
    return users.filter((u) => {
      const roleOk = userRoleFilter === 'all' || u.role === userRoleFilter;
      const qOk =
        !q ||
        u.name.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        u.phone.toLowerCase().includes(q);
      return roleOk && qOk;
    });
  }, [users, userSearch, userRoleFilter]);

  const filteredVehicles = useMemo(() => {
    const q = carSearch.trim().toLowerCase();
    if (!q) return vehicles;
    return vehicles.filter(
      (v) =>
        v.name.toLowerCase().includes(q) ||
        v.brand.toLowerCase().includes(q) ||
        v.dealerName.toLowerCase().includes(q) ||
        v.location.toLowerCase().includes(q)
    );
  }, [vehicles, carSearch]);

  if (!isAdmin) {
    return (
      <div className="flex min-h-[82vh] items-center justify-center bg-[#F8FAF9] px-4 pt-28 pb-20 dark:bg-[#060E0B]">
        <div className="w-full max-w-md rounded-3xl border border-[#D4AF37]/30 bg-white p-8 shadow-xl dark:bg-[#0B1714]">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#032B22] text-[#F5C451]">
            <ShieldAlert className="h-7 w-7" />
          </span>
          <h1 className="mt-5 text-center font-display text-2xl font-bold text-[#032B22] dark:text-white">
            Restricted Admin Portal
          </h1>
          <p className="mt-2 text-center text-xs text-[#64748B] dark:text-white/65">
            Authorized administrator sign-in required to continue.
          </p>
          {adminLoginError && (
            <div className="mt-4 rounded-xl bg-[#DC2626]/10 px-3.5 py-2 text-xs font-semibold text-[#DC2626]">
              {adminLoginError}
            </div>
          )}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setAdminLoginError('');
              const res = authenticateUser(adminEmailInput, adminPassInput);
              if (!res.ok) {
                setAdminLoginError(res.error ?? 'Invalid credentials.');
                return;
              }
              if (res.role !== 'admin') {
                setAdminLoginError('Access denied: administrator privileges required.');
              }
            }}
            className="mt-5 space-y-3"
          >
            <input
              required
              type="email"
              value={adminEmailInput}
              onChange={(e) => setAdminEmailInput(e.target.value)}
              placeholder="Administrator email"
              className="h-11 w-full rounded-xl border border-[#032B22]/15 bg-[#FAFAF7] px-4 text-sm outline-none focus:border-[#065F46] dark:border-white/15 dark:bg-[#071410] dark:text-white"
            />
            <input
              required
              type="password"
              value={adminPassInput}
              onChange={(e) => setAdminPassInput(e.target.value)}
              placeholder="Password"
              className="h-11 w-full rounded-xl border border-[#032B22]/15 bg-[#FAFAF7] px-4 text-sm outline-none focus:border-[#065F46] dark:border-white/15 dark:bg-[#071410] dark:text-white"
            />
            <button
              type="submit"
              className="h-11 w-full rounded-full bg-[#032B22] text-sm font-bold text-[#F5C451] transition hover:bg-[#065F46] hover:text-white"
            >
              Sign In to Admin Portal
            </button>
          </form>
          <Link
            to="/"
            className="mt-4 block text-center text-xs font-semibold text-[#065F46] hover:underline dark:text-[#F5C451]"
          >
            Return to Homepage
          </Link>
        </div>
      </div>
    );
  }

  const maxCatCount = Math.max(1, ...analytics.byCategory.map(([, c]) => c));
  const maxBrandCount = Math.max(1, ...analytics.byBrand.map(([, c]) => c));

  return (
    <div className="min-h-screen bg-[#F8FAF9] pt-28 pb-24 dark:bg-[#060E0B]">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Executive Header with Uploadable Super Admin Photo */}
        <div className="mb-8 flex flex-col justify-between gap-6 rounded-3xl bg-gradient-to-r from-[#032B22] via-[#063E31] to-[#08120F] p-7 text-white shadow-xl lg:flex-row lg:items-center lg:p-9">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            <label className="group relative h-24 w-24 shrink-0 cursor-pointer overflow-hidden rounded-2xl border-2 border-[#D4AF37]/70 bg-[#D4AF37]/15 shadow-lg">
              {adminAvatar ? (
                <img
                  src={adminAvatar}
                  alt={SUPER_ADMIN_ACCOUNT.name}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center font-display text-3xl font-extrabold text-[#F5C451]">
                  MA
                </div>
              )}
              <span className="absolute inset-0 flex flex-col items-center justify-center bg-black/55 opacity-0 transition group-hover:opacity-100">
                <Camera className="h-5 w-5 text-[#F5C451]" />
                <span className="mt-0.5 text-[9.5px] font-bold uppercase tracking-wider text-white">
                  Photo
                </span>
              </span>
              <input type="file" accept="image/*" onChange={handleAvatarUpload} className="hidden" />
            </label>

            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D4AF37]/20 px-3 py-0.5 text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#F5C451]">
                <ShieldCheck className="h-3.5 w-3.5" /> Super Administrator & Founder
              </span>
              <h1 className="mt-1.5 font-display text-2xl font-bold sm:text-3xl">
                {SUPER_ADMIN_ACCOUNT.name}
              </h1>
              <p className="mt-0.5 text-xs text-white/75">
                {SUPER_ADMIN_ACCOUNT.email} · {SUPER_ADMIN_ACCOUNT.phone}
              </p>
              <p className="mt-1 text-[11px] text-[#F5C451]/85">
                Hover photo to upload profile image · Full control over users, cars, payments, deliveries & analytics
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
            <button
              type="button"
              onClick={() => {
                setTab('users');
                setShowAddUser(true);
              }}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-xs font-semibold text-white transition hover:border-[#D4AF37]"
            >
              <UserPlus className="h-3.5 w-3.5" /> Add User
            </button>
            <Link
              to="/"
              className="rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-xs font-semibold text-white transition hover:border-[#D4AF37]"
            >
              View Main Site
            </Link>
          </div>
        </div>

        {/* Executive KPI Cards */}
        <div className="mb-8 grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-6">
          {[
            { label: 'Total Cars', value: vehicles.length, sub: `${analytics.approvedCars} approved`, icon: Car },
            { label: 'Pending Review', value: analytics.pendingCars, sub: `${analytics.soldCars} sold`, icon: ShieldAlert },
            { label: 'Total Users', value: users.length, sub: `${analytics.verifiedUsers} verified`, icon: Users },
            { label: 'Sellers / Buyers', value: `${analytics.sellers} / ${analytics.buyers}`, sub: `${analytics.suspendedUsers} suspended`, icon: BadgeCheck },
            { label: 'Paid Orders', value: analytics.paidCount, sub: formatETB(analytics.paidVolumeETB, lang), icon: CreditCard },
            { label: 'Active Deliveries', value: analytics.activeDeliveries, sub: `${analytics.deliveredCount} delivered`, icon: Truck },
          ].map((k) => {
            const Icon = k.icon;
            return (
              <div
                key={k.label}
                className="luxury-card rounded-2xl border border-[#0A1613]/8 bg-white p-5 dark:border-white/10 dark:bg-[#0B1714]"
              >
                <Icon className="h-5 w-5 text-[#D4AF37]" />
                <p className="mt-3 font-display text-2xl font-bold text-[#032B22] tabular-nums sm:text-3xl dark:text-white">
                  {k.value}
                </p>
                <p className="mt-0.5 text-xs font-semibold text-[#64748B]">{k.label}</p>
                <p className="mt-1 truncate text-[10.5px] text-[#057A55] dark:text-[#10B981]">{k.sub}</p>
              </div>
            );
          })}
        </div>

        {/* Navigation Tabs */}
        <div className="mb-6 flex gap-2 overflow-x-auto pb-2">
          {(
            [
              ['analytics', 'Analytics & Overview', BarChart3],
              ['users', `All Users (${users.length})`, Users],
              ['listings', `Car Listings (${vehicles.length})`, Car],
              ['payments', `Payments (${orders.length})`, CreditCard],
              ['deliveries', `Deliveries (${shipments.length})`, Truck],
              ['audit', `Audit Log (${notifications.length})`, Activity],
              ['settings', 'Responsibilities & Settings', Settings],
            ] as [AdminTab, string, React.ElementType][]
          ).map(([id, label, Icon]) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-semibold transition ${
                tab === id
                  ? 'bg-[#032B22] text-[#F5C451] shadow-md dark:bg-[#D4AF37] dark:text-[#032B22]'
                  : 'border border-[#0A1613]/10 bg-white text-[#64748B] hover:border-[#D4AF37] dark:border-white/10 dark:bg-[#0B1714] dark:text-white/75'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {label}
            </button>
          ))}
        </div>

        {/* Tab Content Panel */}
        <div className="rounded-3xl border border-[#0A1613]/8 bg-white p-6 shadow-sm sm:p-8 dark:border-white/10 dark:bg-[#0B1714]">
          {/* TAB 1: ANALYTICS & OVERVIEW */}
          {tab === 'analytics' && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
                <div className="rounded-2xl bg-[#032B22] p-6 text-white">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#F5C451]">
                    Total Inventory Market Value
                  </p>
                  <p className="mt-2 font-display text-3xl font-bold tabular-nums">
                    {formatETB(analytics.totalInventoryValue, lang)}
                  </p>
                  <p className="mt-1.5 text-xs text-white/65">
                    Combined asking price of all {vehicles.length} listed vehicles.
                  </p>
                </div>
                <div className="rounded-2xl border border-[#D4AF37]/30 bg-[#D4AF37]/10 p-6">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#065F46] dark:text-[#F5C451]">
                    Verified Paid Volume (Sandbox)
                  </p>
                  <p className="mt-2 font-display text-3xl font-bold text-[#032B22] tabular-nums dark:text-white">
                    {formatETB(analytics.paidVolumeETB, lang)}
                  </p>
                  <p className="mt-1.5 text-xs text-[#64748B] dark:text-white/70">
                    From {analytics.paidCount} paid order(s).
                  </p>
                </div>
                <div className="rounded-2xl border border-[#0A1613]/10 bg-[#F1F5F4]/80 p-6 dark:border-white/10 dark:bg-white/5">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                    Est. Platform Commission ({commissionPct}%)
                  </p>
                  <p className="mt-2 font-display text-3xl font-bold text-[#057A55] tabular-nums dark:text-[#10B981]">
                    {formatETB(analytics.estCommissionETB, lang)}
                  </p>
                  <p className="mt-1.5 text-xs text-[#64748B]">
                    Calculated live from paid sandbox volume.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                {/* Vehicles by Category Chart */}
                <div className="rounded-2xl border border-[#0A1613]/8 p-6 dark:border-white/10">
                  <h2 className="font-display text-base font-bold text-[#032B22] dark:text-white">
                    Inventory Analysis by Vehicle Type
                  </h2>
                  <div className="mt-5 space-y-3.5">
                    {analytics.byCategory.map(([cat, count]) => (
                      <div key={cat}>
                        <div className="mb-1 flex justify-between text-xs font-semibold">
                          <span className="text-[#032B22] dark:text-white">{cat}</span>
                          <span className="tabular-nums text-[#057A55] dark:text-[#F5C451]">{count} cars</span>
                        </div>
                        <div className="h-2.5 overflow-hidden rounded-full bg-[#F1F5F4] dark:bg-white/10">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-[#065F46] to-[#D4AF37]"
                            style={{ width: `${(count / maxCatCount) * 100}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Top Brands Chart + User Composition */}
                <div className="space-y-6">
                  <div className="rounded-2xl border border-[#0A1613]/8 p-6 dark:border-white/10">
                    <h2 className="font-display text-base font-bold text-[#032B22] dark:text-white">
                      Top Brands on Platform
                    </h2>
                    <div className="mt-4 space-y-3">
                      {analytics.byBrand.map(([brand, count]) => (
                        <div key={brand}>
                          <div className="mb-1 flex justify-between text-xs font-semibold">
                            <span className="text-[#032B22] dark:text-white">{brand}</span>
                            <span className="tabular-nums text-[#64748B] dark:text-white/70">{count}</span>
                          </div>
                          <div className="h-2 overflow-hidden rounded-full bg-[#F1F5F4] dark:bg-white/10">
                            <div
                              className="h-full rounded-full bg-[#032B22] dark:bg-[#D4AF37]"
                              style={{ width: `${(count / maxBrandCount) * 100}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-2xl border border-[#0A1613]/8 p-6 dark:border-white/10">
                    <h2 className="font-display text-base font-bold text-[#032B22] dark:text-white">
                      Listing Health Breakdown
                    </h2>
                    <div className="mt-4 grid grid-cols-4 gap-2 text-center">
                      {[
                        { l: 'Approved', v: analytics.approvedCars, c: 'text-[#10B981]' },
                        { l: 'Pending', v: analytics.pendingCars, c: 'text-[#F59E0B]' },
                        { l: 'Sold', v: analytics.soldCars, c: 'text-[#D4AF37]' },
                        { l: 'Rejected', v: analytics.rejectedCars, c: 'text-[#DC2626]' },
                      ].map((s) => (
                        <div key={s.l} className="rounded-xl bg-[#F1F5F4] p-3 dark:bg-white/5">
                          <p className={`font-display text-2xl font-bold tabular-nums ${s.c}`}>{s.v}</p>
                          <p className="text-[11px] font-medium text-[#64748B]">{s.l}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: ALL USERS MANAGEMENT */}
          {tab === 'users' && (
            <div className="space-y-5">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div className="flex flex-1 flex-wrap gap-2.5">
                  <div className="relative flex-1 min-w-[200px]">
                    <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
                    <input
                      type="text"
                      value={userSearch}
                      onChange={(e) => setUserSearch(e.target.value)}
                      placeholder="Search users by name, email, or phone..."
                      className="h-10 w-full rounded-xl border border-[#0A1613]/15 bg-[#FAFAF7] pl-9 pr-3 text-xs outline-none dark:border-white/15 dark:bg-[#071410] dark:text-white"
                    />
                  </div>
                  <select
                    value={userRoleFilter}
                    onChange={(e) => setUserRoleFilter(e.target.value as typeof userRoleFilter)}
                    className="h-10 rounded-xl border border-[#0A1613]/15 bg-[#FAFAF7] px-3 text-xs font-semibold outline-none dark:border-white/15 dark:bg-[#071410] dark:text-white"
                  >
                    <option value="all">All Roles ({users.length})</option>
                    <option value="dealer">Sellers ({analytics.sellers})</option>
                    <option value="customer">Buyers ({analytics.buyers})</option>
                    <option value="admin">Super Admin (1)</option>
                  </select>
                </div>
                <button
                  type="button"
                  onClick={() => setShowAddUser((p) => !p)}
                  className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl bg-[#032B22] px-4 text-xs font-semibold text-[#F5C451]"
                >
                  <UserPlus className="h-3.5 w-3.5" /> Add Seller / Buyer
                </button>
              </div>

              {showAddUser && (
                <form
                  onSubmit={handleCreateUser}
                  className="grid grid-cols-1 gap-3 rounded-2xl border border-[#D4AF37]/30 bg-[#D4AF37]/5 p-4 sm:grid-cols-5"
                >
                  <input
                    required
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder="Full Name / Showroom"
                    className="h-10 rounded-xl border border-[#0A1613]/15 bg-white px-3 text-xs dark:bg-[#071410] dark:text-white"
                  />
                  <input
                    required
                    type="email"
                    value={newEmail}
                    onChange={(e) => setNewEmail(e.target.value)}
                    placeholder="Email address"
                    className="h-10 rounded-xl border border-[#0A1613]/15 bg-white px-3 text-xs dark:bg-[#071410] dark:text-white"
                  />
                  <input
                    required
                    value={newPhone}
                    onChange={(e) => setNewPhone(e.target.value)}
                    placeholder="+251 9..."
                    className="h-10 rounded-xl border border-[#0A1613]/15 bg-white px-3 text-xs dark:bg-[#071410] dark:text-white"
                  />
                  <select
                    value={newRole}
                    onChange={(e) => setNewRole(e.target.value as 'customer' | 'dealer')}
                    className="h-10 rounded-xl border border-[#0A1613]/15 bg-white px-3 text-xs dark:bg-[#071410] dark:text-white"
                  >
                    <option value="dealer">Car Seller</option>
                    <option value="customer">Car Buyer</option>
                  </select>
                  <button
                    type="submit"
                    className="h-10 rounded-xl bg-[#D4AF37] text-xs font-bold text-[#032B22]"
                  >
                    Create User
                  </button>
                </form>
              )}

              <div className="overflow-x-auto">
                <table className="w-full min-w-[760px] text-left text-xs">
                  <thead>
                    <tr className="border-b border-[#0A1613]/10 text-[#64748B] dark:border-white/10">
                      <th className="pb-3">User</th>
                      <th className="pb-3">Contact</th>
                      <th className="pb-3">Role</th>
                      <th className="pb-3">Joined</th>
                      <th className="pb-3">Status</th>
                      <th className="pb-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#0A1613]/8 dark:divide-white/10">
                    {filteredUsers.map((u) => {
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
                          <td className="py-3.5 text-[#64748B]">{u.createdAt}</td>
                          <td className="py-3.5">
                            <span className={`font-semibold ${u.status === 'Active' ? 'text-[#10B981]' : 'text-[#DC2626]'}`}>
                              {u.status}
                            </span>
                          </td>
                          <td className="py-3.5 text-right space-x-1.5 whitespace-nowrap">
                            {!isFounder ? (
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
                            ) : (
                              <span className="text-[11px] font-semibold text-[#D4AF37]">Protected Founder</span>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 3: CAR LISTINGS MODERATION */}
          {tab === 'listings' && (
            <div className="space-y-4">
              <div className="relative max-w-md">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
                <input
                  type="text"
                  value={carSearch}
                  onChange={(e) => setCarSearch(e.target.value)}
                  placeholder="Search listings by model, brand, seller, city..."
                  className="h-10 w-full rounded-xl border border-[#0A1613]/15 bg-[#FAFAF7] pl-9 pr-3 text-xs outline-none dark:border-white/15 dark:bg-[#071410] dark:text-white"
                />
              </div>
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
                    {filteredVehicles.map((v) => (
                      <tr key={v.id}>
                        <td className="py-3.5 pr-4">
                          <div className="flex items-center gap-3">
                            <img src={v.image} alt={v.name} className="h-12 w-20 shrink-0 rounded-lg object-cover" />
                            <div>
                              <Link to={`/vehicle/${v.id}`} className="font-display text-sm font-bold text-[#032B22] hover:underline dark:text-white">
                                {v.name}
                              </Link>
                              <p className="line-clamp-1 max-w-xs text-[11px] text-[#64748B]">{v.description}</p>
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
                              className="inline-flex items-center gap-1 rounded-full bg-[#10B981]/15 px-3 py-1 font-semibold text-[#065F46]"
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
                            className="inline-flex items-center gap-1 rounded-full bg-[#DC2626]/10 px-3 py-1 font-semibold text-[#DC2626]"
                          >
                            <Trash2 className="h-3 w-3" /> Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 4: PAYMENTS */}
          {tab === 'payments' && (
            orders.length === 0 ? (
              <p className="py-12 text-center text-sm text-[#64748B]">
                No buyer payments yet. Open any car and complete Pay & Buy to inspect receipts here.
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
                        <p className="font-display text-sm font-bold text-[#032B22] dark:text-white">{o.vehicleName}</p>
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

          {/* TAB 5: DELIVERIES */}
          {tab === 'deliveries' && (
            <div className="space-y-3">
              {shipments.map((s) => (
                <div
                  key={s.trackingId}
                  className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#0A1613]/10 p-4 dark:border-white/10"
                >
                  <div>
                    <p className="font-mono text-xs font-bold text-[#065F46] dark:text-[#F5C451]">{s.trackingId}</p>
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

          {/* TAB 6: AUDIT LOG */}
          {tab === 'audit' && (
            <div className="space-y-2.5">
              {notifications.map((n) => (
                <div
                  key={n.id}
                  className="flex items-start justify-between gap-4 rounded-2xl border border-[#0A1613]/8 bg-[#F8FAF9] p-4 text-xs dark:border-white/10 dark:bg-white/5"
                >
                  <div>
                    <p className="font-semibold text-[#032B22] dark:text-white">{n.title}</p>
                    <p className="mt-0.5 text-[#64748B] dark:text-white/65">{n.message}</p>
                  </div>
                  <span className="shrink-0 text-[11px] font-medium text-[#64748B]">{n.time}</span>
                </div>
              ))}
            </div>
          )}

          {/* TAB 7: RESPONSIBILITIES & SETTINGS */}
          {tab === 'settings' && (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <div className="rounded-2xl border border-[#D4AF37]/30 bg-[#032B22] p-6 text-white">
                <h2 className="font-display text-lg font-bold text-[#F5C451]">
                  Super Admin Responsibilities ({SUPER_ADMIN_ACCOUNT.name})
                </h2>
                <ul className="mt-4 space-y-2.5 text-xs text-white/85">
                  {RESPONSIBILITIES.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-4 rounded-2xl border border-[#0A1613]/10 p-6 dark:border-white/10">
                <h2 className="font-display text-lg font-bold text-[#032B22] dark:text-white">
                  Platform Policies
                </h2>
                <label className="block text-xs font-semibold text-[#64748B]">
                  Marketplace Commission (%): <strong className="text-[#032B22] dark:text-[#F5C451]">{commissionPct}%</strong>
                  <input
                    type="range"
                    min={1}
                    max={10}
                    step={0.5}
                    value={commissionPct}
                    onChange={(e) => setCommissionPct(Number(e.target.value))}
                    className="mt-1.5 w-full accent-[#065F46]"
                  />
                </label>
                <label className="flex items-center justify-between rounded-xl bg-[#F1F5F4] p-3.5 text-xs font-semibold dark:bg-white/5">
                  <span>Auto-Approve Seller Listings</span>
                  <input
                    type="checkbox"
                    checked={autoApproveListings}
                    onChange={(e) => {
                      setAutoApproveListings(e.target.checked);
                      notify('Updated listing approval policy (demo setting)', 'info');
                    }}
                    className="h-4 w-4 accent-[#065F46]"
                  />
                </label>
                <label className="flex items-center justify-between rounded-xl bg-[#F1F5F4] p-3.5 text-xs font-semibold dark:bg-white/5">
                  <span>Maintenance Notice Banner</span>
                  <input
                    type="checkbox"
                    checked={maintenanceMode}
                    onChange={(e) => {
                      setMaintenanceMode(e.target.checked);
                      notify('Updated maintenance flag (demo setting)', 'info');
                    }}
                    className="h-4 w-4 accent-[#DC2626]"
                  />
                </label>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
