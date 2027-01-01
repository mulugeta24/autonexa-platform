import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  BadgeCheck,
  Building2,
  Calendar,
  CheckCircle2,
  CreditCard,
  Heart,
  MapPin,
  Scale,
  ShieldCheck,
  Smartphone,
  Truck,
} from 'lucide-react';
import { formatETB } from '../data/mockData';
import { useApp } from '../context/AppContext';
import { PurchaseOrder } from '../types';

export const VehicleDetailPage: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    lang,
    vehicles,
    favorites,
    toggleFavorite,
    compareIds,
    toggleCompare,
    createOrder,
    createTestDrive,
    createShipment,
    user,
  } = useApp();

  const vehicle = vehicles.find((v) => v.id === id);

  const [downPct, setDownPct] = useState(30);
  const [months, setMonths] = useState(48);
  const [activeTab, setActiveTab] = useState<'order' | 'testdrive' | 'delivery'>('order');
  const [receiptOrder, setReceiptOrder] = useState<PurchaseOrder | null>(null);

  // Forms state
  const [buyerName, setBuyerName] = useState(user?.name ?? '');
  const [phone, setPhone] = useState(user?.phone ?? '+251 ');
  const [paymentMethod, setPaymentMethod] =
    useState<PurchaseOrder['paymentMethod']>('Chapa (Sandbox)');
  const [tdDate, setTdDate] = useState('2026-12-30');
  const [showroom, setShowroom] = useState('Bole Showroom · Addis Ababa');
  const [destination, setDestination] = useState('Hawassa · Central Depot');
  const [deliveryMethod, setDeliveryMethod] = useState<'Enclosed Carrier' | 'Open Flatbed'>('Enclosed Carrier');

  if (!vehicle) {
    return (
      <div className="flex min-h-[75vh] flex-col items-center justify-center px-4 pt-24 text-center">
        <h1 className="font-display text-3xl font-bold text-[#032B22] dark:text-white">
          Vehicle Not Found
        </h1>
        <p className="mt-2 text-sm text-[#64748B]">This listing may have been removed or sold.</p>
        <Link
          to="/marketplace"
          className="mt-6 rounded-full bg-[#032B22] px-6 py-3 text-sm font-semibold text-[#F5C451]"
        >
          Back to Marketplace
        </Link>
      </div>
    );
  }

  const principal = vehicle.priceETB * (1 - downPct / 100);
  const r = 0.16 / 12;
  const monthlyPayment = Math.round(
    (principal * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1)
  );

  const similar = vehicles.filter((v) => v.id !== vehicle.id).slice(0, 3);
  const isFav = favorites.includes(vehicle.id);
  const isCompared = compareIds.includes(vehicle.id);

  const handleOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const isBankTransfer = paymentMethod === 'Bank Transfer';
    const created = createOrder({
      vehicleId: vehicle.id,
      vehicleName: vehicle.name,
      vehicleImage: vehicle.image,
      priceETB: vehicle.priceETB,
      buyerName: buyerName.trim() || user?.name || 'Guest Buyer',
      buyerEmail: user?.email,
      sellerName: vehicle.dealerName,
      phone: phone.trim(),
      paymentMethod,
      paymentStatus: isBankTransfer ? 'Pending Verification' : 'Paid (Sandbox)',
    });
    setReceiptOrder(created);
  };

  const handleTestDrive = (e: React.FormEvent) => {
    e.preventDefault();
    createTestDrive({
      vehicleId: vehicle.id,
      vehicleName: vehicle.name,
      preferredDate: tdDate,
      showroom,
      customerName: buyerName.trim() || 'Guest Customer',
      phone: phone.trim(),
    });
    navigate('/dashboard');
  };

  const handleDelivery = (e: React.FormEvent) => {
    e.preventDefault();
    createShipment({
      vehicle: vehicle.name,
      origin: vehicle.location,
      destination,
      method: deliveryMethod,
      estimatedCostETB: deliveryMethod === 'Enclosed Carrier' ? 32000 : 24500,
    });
    navigate('/delivery');
  };

  return (
    <div className="min-h-screen bg-[#FAFAF7] pt-28 pb-24 dark:bg-[#07110E]">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <Link
          to="/marketplace"
          className="mb-6 inline-flex items-center gap-2 text-xs font-semibold text-[#065F46] hover:underline dark:text-[#F5C451]"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Marketplace
        </Link>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left: Media & Specs */}
          <div className="lg:col-span-7 space-y-6">
            <div className="relative overflow-hidden rounded-3xl border border-[#032B22]/10 bg-[#032B22] shadow-lg">
              <img
                src={vehicle.image}
                alt={vehicle.name}
                className="aspect-[16/10] w-full object-cover"
              />
              <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                <span className="rounded-full bg-[#032B22]/85 px-3 py-1 text-xs font-semibold text-[#F5C451] backdrop-blur">
                  {vehicle.condition}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-[#032B22]">
                  <ShieldCheck className="h-4 w-4 text-[#10B981]" />
                  {vehicle.inspectionStatus} ({vehicle.inspectionScore}/100)
                </span>
              </div>
            </div>

            <div className="rounded-3xl border border-[#032B22]/10 bg-white p-6 sm:p-8 dark:border-white/10 dark:bg-[#0A1C17]">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#032B22]/8 pb-5 dark:border-white/10">
                <div>
                  <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#065F46] dark:text-[#10B981]">
                    <BadgeCheck className="h-4 w-4" /> {vehicle.dealerName}
                  </p>
                  <h1 className="mt-1 font-display text-2xl font-bold text-[#032B22] sm:text-3xl dark:text-white">
                    {vehicle.name}
                  </h1>
                  <p className="mt-1 inline-flex items-center gap-1 text-sm text-[#64748B]">
                    <MapPin className="h-4 w-4 text-[#D4AF37]" /> {vehicle.location}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => toggleFavorite(vehicle.id, vehicle.name)}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold ${
                      isFav
                        ? 'border-[#DC2626] bg-[#DC2626] text-white'
                        : 'border-[#032B22]/15 text-[#032B22] dark:border-white/20 dark:text-white'
                    }`}
                  >
                    <Heart className={`h-3.5 w-3.5 ${isFav ? 'fill-current' : ''}`} />
                    {isFav ? 'Saved' : 'Save'}
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleCompare(vehicle.id, vehicle.name)}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold ${
                      isCompared
                        ? 'border-[#D4AF37] bg-[#D4AF37] text-[#032B22]'
                        : 'border-[#032B22]/15 text-[#032B22] dark:border-white/20 dark:text-white'
                    }`}
                  >
                    <Scale className="h-3.5 w-3.5" />
                    Compare
                  </button>
                </div>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-[#64748B] dark:text-white/75">
                {vehicle.description}
              </p>

              <h2 className="mt-7 font-display text-lg font-bold text-[#032B22] dark:text-white">
                Technical Specifications
              </h2>
              <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  { l: 'Year', v: vehicle.year },
                  { l: 'Mileage', v: `${vehicle.mileageKm.toLocaleString()} km` },
                  { l: 'Fuel Type', v: vehicle.fuelType },
                  { l: 'Transmission', v: vehicle.transmission },
                  { l: 'Engine', v: vehicle.engine },
                  { l: 'Horsepower', v: vehicle.horsepower },
                  { l: 'Drivetrain', v: vehicle.drivetrain },
                  { l: 'Seats', v: `${vehicle.seats} Seats` },
                ].map((s) => (
                  <div key={s.l} className="rounded-xl bg-[#F1F5F4] p-3 dark:bg-white/5">
                    <p className="text-[10.5px] uppercase tracking-wider text-[#64748B]">{s.l}</p>
                    <p className="mt-1 text-xs font-bold text-[#032B22] dark:text-white">{s.v}</p>
                  </div>
                ))}
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#032B22]/8 p-4 dark:border-white/10">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#065F46] dark:text-[#F5C451]">
                    Safety Features
                  </h3>
                  <ul className="mt-2.5 space-y-1.5 text-xs text-[#64748B] dark:text-white/70">
                    {vehicle.safetyFeatures.map((f) => (
                      <li key={f} className="flex items-center gap-1.5">
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#10B981]" /> {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-2xl border border-[#032B22]/8 p-4 dark:border-white/10">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#065F46] dark:text-[#F5C451]">
                    Interior & Tech
                  </h3>
                  <ul className="mt-2.5 space-y-1.5 text-xs text-[#64748B] dark:text-white/70">
                    {vehicle.interiorFeatures.map((f) => (
                      <li key={f} className="flex items-center gap-1.5">
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#D4AF37]" /> {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Live Action Panel & Financing */}
          <div className="lg:col-span-5 space-y-6">
            <div className="sticky top-28 space-y-6">
              <div className="rounded-3xl border border-[#D4AF37]/30 bg-white p-6 shadow-xl dark:bg-[#0A1C17]">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                  Listing Price
                </p>
                <p className="mt-1 font-display text-3xl font-bold text-[#032B22] tabular-nums dark:text-[#F5C451]">
                  {formatETB(vehicle.priceETB, lang)}
                </p>

                {/* Action Tabs */}
                <div className="mt-5 grid grid-cols-3 gap-1.5 rounded-2xl bg-[#F1F5F4] p-1.5 dark:bg-white/5">
                  <button
                    type="button"
                    onClick={() => setActiveTab('order')}
                    className={`rounded-xl py-2 text-xs font-semibold transition ${
                      activeTab === 'order'
                        ? 'bg-[#032B22] text-[#F5C451]'
                        : 'text-[#64748B] hover:text-[#032B22]'
                    }`}
                  >
                    Pay & Buy
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('testdrive')}
                    className={`inline-flex items-center justify-center gap-1 rounded-xl py-2 text-xs font-semibold transition ${
                      activeTab === 'testdrive'
                        ? 'bg-[#032B22] text-[#F5C451]'
                        : 'text-[#64748B] hover:text-[#032B22]'
                    }`}
                  >
                    <Calendar className="h-3 w-3" /> Test Drive
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('delivery')}
                    className={`inline-flex items-center justify-center gap-1 rounded-xl py-2 text-xs font-semibold transition ${
                      activeTab === 'delivery'
                        ? 'bg-[#032B22] text-[#F5C451]'
                        : 'text-[#64748B] hover:text-[#032B22]'
                    }`}
                  >
                    <Truck className="h-3 w-3" /> Deliver
                  </button>
                </div>

                {activeTab === 'order' && (
                  receiptOrder ? (
                    <div className="mt-5 space-y-4 rounded-2xl border border-[#10B981]/35 bg-[#10B981]/8 p-5">
                      <div className="flex items-center gap-2 text-[#065F46] dark:text-[#10B981]">
                        <CheckCircle2 className="h-5 w-5" />
                        <h3 className="font-display text-base font-bold">
                          {receiptOrder.paymentStatus === 'Paid (Sandbox)'
                            ? 'Payment Successful!'
                            : 'Order Submitted for Verification'}
                        </h3>
                      </div>
                      <div className="space-y-1.5 rounded-xl bg-white p-3.5 text-xs dark:bg-[#071410]">
                        <div className="flex justify-between">
                          <span className="text-[#64748B]">Order ID</span>
                          <span className="font-mono font-bold text-[#032B22] dark:text-[#F5C451]">{receiptOrder.id}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-[#64748B]">Transaction Ref</span>
                          <span className="font-mono font-semibold text-[#032B22] dark:text-white">{receiptOrder.transactionRef}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-[#64748B]">Method</span>
                          <span className="font-semibold text-[#032B22] dark:text-white">{receiptOrder.paymentMethod}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-[#64748B]">Amount</span>
                          <span className="font-display font-bold text-[#065F46] tabular-nums dark:text-[#F5C451]">
                            {formatETB(receiptOrder.priceETB, lang)}
                          </span>
                        </div>
                      </div>
                      <div className="grid grid-cols-1 gap-2">
                        <button
                          type="button"
                          onClick={() => setActiveTab('delivery')}
                          className="w-full rounded-xl bg-[#032B22] py-2.5 text-xs font-bold text-[#F5C451] hover:bg-[#065F46]"
                        >
                          Next: Request Nationwide Delivery →
                        </button>
                        <div className="grid grid-cols-2 gap-2">
                          <Link
                            to="/customer"
                            className="rounded-xl border border-[#032B22]/15 py-2 text-center text-xs font-semibold text-[#032B22] dark:border-white/20 dark:text-white"
                          >
                            My Orders
                          </Link>
                          <Link
                            to="/"
                            className="rounded-xl border border-[#032B22]/15 py-2 text-center text-xs font-semibold text-[#032B22] dark:border-white/20 dark:text-white"
                          >
                            Main Page
                          </Link>
                        </div>
                      </div>
                    </div>
                  ) : (
                  <form onSubmit={handleOrder} className="mt-5 space-y-3">
                    {vehicle.listingStatus === 'Sold' ? (
                      <div className="rounded-2xl border border-[#D4AF37]/30 bg-[#032B22] p-4 text-center text-white">
                        <p className="text-sm font-bold text-[#F5C451]">This vehicle has been sold</p>
                        <p className="mt-1 text-xs text-white/75">
                          Browse similar available cars in the Marketplace.
                        </p>
                      </div>
                    ) : (
                      <>
                        <div className="rounded-xl bg-[#F1F5F4] p-3 text-xs dark:bg-white/5">
                          <div className="flex items-center justify-between">
                            <span className="text-[#64748B]">Total Payable</span>
                            <strong className="font-display text-sm text-[#032B22] tabular-nums dark:text-[#F5C451]">
                              {formatETB(vehicle.priceETB, lang)}
                            </strong>
                          </div>
                          <p className="mt-1 text-[11px] text-[#64748B]">
                            Seller: <strong className="text-[#032B22] dark:text-white">{vehicle.dealerName}</strong>
                            {vehicle.sellerPhone ? ` · ${vehicle.sellerPhone}` : ''}
                          </p>
                        </div>
                        <input
                          required
                          type="text"
                          value={buyerName}
                          onChange={(e) => setBuyerName(e.target.value)}
                          placeholder="Buyer Full Name"
                          className="h-11 w-full rounded-xl border border-[#032B22]/15 bg-[#FAFAF7] px-4 text-sm outline-none dark:border-white/15 dark:bg-[#071410] dark:text-white"
                        />
                        <input
                          required
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+251 9..."
                          className="h-11 w-full rounded-xl border border-[#032B22]/15 bg-[#FAFAF7] px-4 text-sm outline-none dark:border-white/15 dark:bg-[#071410] dark:text-white"
                        />

                        <div>
                          <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                            Select Payment Method
                          </p>
                          <div className="grid grid-cols-2 gap-2">
                            {(
                              [
                                { id: 'Chapa (Sandbox)', title: 'Chapa', sub: 'Instant Checkout', Icon: CreditCard },
                                { id: 'Telebirr (Sandbox)', title: 'Telebirr', sub: 'Mobile Wallet', Icon: Smartphone },
                                { id: 'CBE Birr (Sandbox)', title: 'CBE Birr', sub: 'CBE Wallet', Icon: Smartphone },
                                { id: 'Bank Transfer', title: 'Bank Transfer', sub: 'CBE / Awash', Icon: Building2 },
                              ] as {
                                id: PurchaseOrder['paymentMethod'];
                                title: string;
                                sub: string;
                                Icon: React.ElementType;
                              }[]
                            ).map(({ id, title, sub, Icon }) => {
                              const selected = paymentMethod === id;
                              return (
                                <button
                                  key={id}
                                  type="button"
                                  onClick={() => setPaymentMethod(id)}
                                  className={`flex items-center gap-2 rounded-xl border p-2.5 text-left transition ${
                                    selected
                                      ? 'border-[#D4AF37] bg-[#032B22] text-white'
                                      : 'border-[#032B22]/12 bg-[#FAFAF7] text-[#032B22] hover:border-[#D4AF37]/60 dark:border-white/12 dark:bg-[#071410] dark:text-white'
                                  }`}
                                >
                                  <Icon className={`h-4 w-4 shrink-0 ${selected ? 'text-[#F5C451]' : 'text-[#065F46]'}`} />
                                  <span className="min-w-0">
                                    <span className="block truncate text-xs font-bold">{title}</span>
                                    <span className={`block truncate text-[10px] ${selected ? 'text-white/70' : 'text-[#64748B]'}`}>
                                      {sub}
                                    </span>
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <button
                          type="submit"
                          className="w-full rounded-xl bg-[#D4AF37] py-3.5 text-sm font-bold text-[#032B22] shadow-md transition hover:bg-[#F5C451]"
                        >
                          {paymentMethod === 'Bank Transfer'
                            ? 'Submit Bank Transfer Order'
                            : `Pay ${formatETB(vehicle.priceETB, lang)} via ${paymentMethod.replace(' (Sandbox)', '')}`}
                        </button>
                        <p className="text-center text-[11px] text-[#64748B]">
                          Sandbox checkout · Instant receipt, seller notification & Super Admin sync.
                        </p>
                      </>
                    )}
                  </form>
                  )
                )}

                {activeTab === 'testdrive' && (
                  <form onSubmit={handleTestDrive} className="mt-5 space-y-3">
                    <input
                      required
                      type="text"
                      value={buyerName}
                      onChange={(e) => setBuyerName(e.target.value)}
                      placeholder="Your Full Name"
                      className="h-11 w-full rounded-xl border border-[#032B22]/15 bg-[#FAFAF7] px-4 text-sm outline-none dark:border-white/15 dark:bg-[#071410] dark:text-white"
                    />
                    <input
                      required
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+251 9..."
                      className="h-11 w-full rounded-xl border border-[#032B22]/15 bg-[#FAFAF7] px-4 text-sm outline-none dark:border-white/15 dark:bg-[#071410] dark:text-white"
                    />
                    <input
                      required
                      type="date"
                      value={tdDate}
                      onChange={(e) => setTdDate(e.target.value)}
                      className="h-11 w-full rounded-xl border border-[#032B22]/15 bg-[#FAFAF7] px-4 text-sm outline-none dark:border-white/15 dark:bg-[#071410] dark:text-white"
                    />
                    <select
                      value={showroom}
                      onChange={(e) => setShowroom(e.target.value)}
                      className="h-11 w-full rounded-xl border border-[#032B22]/15 bg-[#FAFAF7] px-3 text-sm outline-none dark:border-white/15 dark:bg-[#071410] dark:text-white"
                    >
                      <option>Bole Showroom · Addis Ababa</option>
                      <option>Kazanchis EV Hub · Addis Ababa</option>
                      <option>Hawassa Lakeview Partner</option>
                    </select>
                    <button
                      type="submit"
                      className="w-full rounded-xl bg-[#D4AF37] py-3.5 text-sm font-bold text-[#032B22] transition hover:bg-[#F5C451]"
                    >
                      Confirm Test Drive Slot
                    </button>
                  </form>
                )}

                {activeTab === 'delivery' && (
                  <form onSubmit={handleDelivery} className="mt-5 space-y-3">
                    <div className="rounded-xl bg-[#F1F5F4] p-3 text-xs dark:bg-white/5">
                      <span className="text-[#64748B]">Pickup:</span>{' '}
                      <strong className="text-[#032B22] dark:text-white">{vehicle.location}</strong>
                    </div>
                    <select
                      value={destination}
                      onChange={(e) => setDestination(e.target.value)}
                      className="h-11 w-full rounded-xl border border-[#032B22]/15 bg-[#FAFAF7] px-3 text-sm outline-none dark:border-white/15 dark:bg-[#071410] dark:text-white"
                    >
                      <option>Hawassa · Central Depot</option>
                      <option>Bahir Dar · Tana Plaza</option>
                      <option>Dire Dawa · Logistics Hub</option>
                      <option>Adama · Industrial Corridor</option>
                      <option>Mekelle · City Center</option>
                    </select>
                    <select
                      value={deliveryMethod}
                      onChange={(e) => setDeliveryMethod(e.target.value as 'Enclosed Carrier' | 'Open Flatbed')}
                      className="h-11 w-full rounded-xl border border-[#032B22]/15 bg-[#FAFAF7] px-3 text-sm outline-none dark:border-white/15 dark:bg-[#071410] dark:text-white"
                    >
                      <option value="Enclosed Carrier">Enclosed Carrier (ETB 32,000 est.)</option>
                      <option value="Open Flatbed">Open Flatbed (ETB 24,500 est.)</option>
                    </select>
                    <button
                      type="submit"
                      className="w-full rounded-xl bg-[#065F46] py-3.5 text-sm font-bold text-white transition hover:bg-[#032B22]"
                    >
                      Create Trackable Delivery
                    </button>
                  </form>
                )}
              </div>

              {/* Financing Calculator */}
              <div className="rounded-3xl border border-[#032B22]/10 bg-white p-6 dark:border-white/10 dark:bg-[#0A1C17]">
                <h3 className="font-display text-sm font-bold text-[#032B22] dark:text-white">
                  Financing Calculator (Demo 16% APR)
                </h3>
                <p className="mt-2 font-display text-2xl font-bold text-[#065F46] tabular-nums dark:text-[#F5C451]">
                  {formatETB(monthlyPayment, lang)} <span className="text-xs font-normal text-[#64748B]">/ mo</span>
                </p>
                <div className="mt-4 space-y-3 text-xs text-[#64748B]">
                  <label className="block">
                    Down Payment: <strong className="text-[#032B22] dark:text-white">{downPct}%</strong>
                    <input
                      type="range"
                      min={20}
                      max={60}
                      step={5}
                      value={downPct}
                      onChange={(e) => setDownPct(Number(e.target.value))}
                      className="mt-1 w-full accent-[#065F46]"
                    />
                  </label>
                  <label className="block">
                    Term: <strong className="text-[#032B22] dark:text-white">{months} months</strong>
                    <input
                      type="range"
                      min={12}
                      max={72}
                      step={12}
                      value={months}
                      onChange={(e) => setMonths(Number(e.target.value))}
                      className="mt-1 w-full accent-[#065F46]"
                    />
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Similar Vehicles */}
        <div className="mt-20">
          <h2 className="mb-6 font-display text-2xl font-bold text-[#032B22] dark:text-white">
            Similar Vehicles
          </h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {similar.map((item) => (
              <Link
                key={item.id}
                to={`/vehicle/${item.id}`}
                className="group overflow-hidden rounded-2xl border border-[#032B22]/8 bg-white transition hover:border-[#D4AF37] dark:border-white/10 dark:bg-[#0A1C17]"
              >
                <img src={item.image} alt={item.name} className="aspect-[16/10] w-full object-cover" />
                <div className="p-4">
                  <p className="font-display text-base font-bold text-[#032B22] dark:text-white">
                    {item.name}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#065F46] tabular-nums dark:text-[#F5C451]">
                    {formatETB(item.priceETB, lang)}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
