import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, ImagePlus, ShieldCheck } from 'lucide-react';
import { BRANDS, ETHIOPIAN_LOCATIONS, formatETB } from '../data/mockData';
import { useApp } from '../context/AppContext';
import { Vehicle, VehicleCategory } from '../types';

const PRESET_IMAGES: { label: string; category: VehicleCategory; url: string }[] = [
  { label: 'SUV', category: 'SUV', url: '/images/car-landcruiser.jpg' },
  { label: 'Sedan', category: 'Sedan', url: '/images/car-byd-han.jpg' },
  { label: 'Hatchback', category: 'Hatchback', url: '/images/hero-ev.jpg' },
  { label: 'Coupe', category: 'Coupe', url: '/images/car-mercedes-gle.jpg' },
  { label: 'Convertible', category: 'Convertible', url: '/images/car-byd-han.jpg' },
  { label: 'Pickup', category: 'Pickup', url: '/images/car-hilux.jpg' },
  { label: 'Van & Minibus', category: 'Van', url: '/images/car-landcruiser.jpg' },
  { label: 'Truck', category: 'Truck', url: '/images/car-hilux.jpg' },
  { label: 'Luxury', category: 'Luxury', url: '/images/hero-suv.jpg' },
  { label: 'Electric (EV)', category: 'Electric', url: '/images/hero-ev.jpg' },
  { label: 'Hybrid', category: 'Hybrid', url: '/images/car-lexus-rx.jpg' },
  { label: 'Commercial', category: 'Commercial', url: '/images/car-hilux.jpg' },
];

const STEPS = [
  'Vehicle Info',
  'Specs',
  'Condition',
  'Photos',
  'Pricing',
  'Seller Info',
  'Review & Submit',
];

export const SellVehiclePage: React.FC = () => {
  const navigate = useNavigate();
  const { addVehicle, user, lang, notify, setAuthModalMode } = useApp();
  const [step, setStep] = useState(0);

  const [brand, setBrand] = useState('Toyota');
  const [model, setModel] = useState('');
  const [year, setYear] = useState(2024);
  const [category, setCategory] = useState<VehicleCategory>('SUV');
  const [engine, setEngine] = useState('2.5L Hybrid');
  const [horsepower, setHorsepower] = useState('218 HP');
  const [fuelType, setFuelType] = useState<Vehicle['fuelType']>('Hybrid');
  const [transmission, setTransmission] = useState<Vehicle['transmission']>('Automatic');
  const [drivetrain, setDrivetrain] = useState('AWD');
  const [condition, setCondition] = useState<Vehicle['condition']>('Foreign Used');
  const [mileageKm, setMileageKm] = useState(12000);
  const [location, setLocation] = useState('Addis Ababa · Bole');
  const [exteriorColor, setExteriorColor] = useState('Pearl White');
  const [image, setImage] = useState(PRESET_IMAGES[0].url);
  const [priceETB, setPriceETB] = useState(8500000);
  const [description, setDescription] = useState(
    'Well-maintained vehicle with complete service records and verified ownership documents.'
  );
  const [sellerName, setSellerName] = useState(user?.name ?? '');
  const [sellerPhone, setSellerPhone] = useState(user?.phone ?? '+251 ');

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 3 * 1024 * 1024) {
      notify('Please pick an image under 3MB for local browser storage.', 'warning');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') setImage(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const canProceed = () => {
    if (step === 0 && !model.trim()) return false;
    if (step === 4 && priceETB < 100000) return false;
    if (step === 5 && (!sellerName.trim() || !sellerPhone.trim())) return false;
    return true;
  };

  const handlePublish = () => {
    const newVehicle: Vehicle = {
      id: `veh-user-${Date.now()}`,
      name: `${brand} ${model.trim()}`,
      brand,
      model: model.trim(),
      year,
      mileageKm,
      fuelType,
      transmission,
      condition,
      location,
      priceETB,
      category: [category],
      image,
      dealerName: sellerName.trim() || user?.name || 'Private Seller',
      dealerVerified: user?.role === 'admin' || user?.role === 'dealer',
      sellerId: user?.id,
      sellerEmail: user?.email,
      sellerPhone: sellerPhone.trim(),
      inspectionStatus: 'Inspection Pending',
      inspectionScore: 90,
      engine,
      horsepower,
      drivetrain,
      exteriorColor,
      interiorColor: 'Standard Trim',
      seats: 5,
      deliveryAvailable: true,
      featured: true,
      isNewListing: true,
      isUserSubmitted: true,
      listingStatus: 'Approved',
      description,
      safetyFeatures: ['Dual Front Airbags', 'ABS Braking', 'Stability Control'],
      interiorFeatures: ['Air Conditioning', 'Touchscreen Infotainment', 'Power Windows'],
    };

    addVehicle(newVehicle);
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-[#FAFAF7] pt-28 pb-24 dark:bg-[#07110E]">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="mb-8 text-center">
          <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#065F46] dark:text-[#D4AF37]">
            Live 7-Step Listing Wizard
          </span>
          <h1 className="mt-2 font-display text-3xl font-bold text-[#032B22] sm:text-4xl dark:text-white">
            Sell Your Vehicle on AutoNexa
          </h1>
          <p className="mt-2 text-sm text-[#64748B]">
            Add your car photo, description, specs, and price — it displays immediately on the Main Page!
          </p>
          <div className="mx-auto mt-5 grid max-w-3xl grid-cols-2 gap-2 sm:grid-cols-4">
            {[
              { n: '1', label: 'Seller Register / Login', active: Boolean(user) },
              { n: '2', label: 'Add Car, Photo & Price', active: true },
              { n: '3', label: 'Displays on Main Page', active: step === 6 },
              { n: '4', label: 'Buyer Pays & Buys', active: false },
            ].map((item) => (
              <div
                key={item.n}
                className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-left text-[11px] font-semibold ${
                  item.active
                    ? 'border-[#10B981]/40 bg-[#10B981]/10 text-[#065F46] dark:text-[#10B981]'
                    : 'border-[#032B22]/10 bg-white text-[#64748B] dark:border-white/10 dark:bg-[#0A1C17] dark:text-white/60'
                }`}
              >
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#032B22] text-[10px] font-bold text-[#F5C451]">
                  {item.n}
                </span>
                <span className="truncate">{item.label}</span>
              </div>
            ))}
          </div>

          {!user && (
            <div className="mx-auto mt-4 inline-flex flex-wrap items-center justify-center gap-3 rounded-2xl border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-5 py-2.5 text-xs">
              <span className="font-medium text-[#032B22] dark:text-[#FAFAF7]">
                Signing in links this car directly to your Seller account.
              </span>
              <button
                type="button"
                onClick={() => setAuthModalMode('signup')}
                className="rounded-full bg-[#032B22] px-3.5 py-1 font-bold text-[#F5C451]"
              >
                Register as Seller
              </button>
              <button
                type="button"
                onClick={() => setAuthModalMode('signin')}
                className="font-bold text-[#065F46] hover:underline dark:text-[#F5C451]"
              >
                Sign In
              </button>
            </div>
          )}
        </div>

        {/* Progress Bar */}
        <div className="mb-8 grid grid-cols-7 gap-1.5">
          {STEPS.map((label, idx) => (
            <button
              key={label}
              type="button"
              onClick={() => idx <= step && setStep(idx)}
              className="text-left"
            >
              <div
                className={`h-2 rounded-full transition-all ${
                  idx < step
                    ? 'bg-[#10B981]'
                    : idx === step
                    ? 'bg-[#D4AF37]'
                    : 'bg-[#032B22]/12 dark:bg-white/12'
                }`}
              />
              <p
                className={`mt-1.5 hidden text-[10.5px] font-semibold sm:block ${
                  idx === step ? 'text-[#032B22] dark:text-[#F5C451]' : 'text-[#64748B]'
                }`}
              >
                {idx + 1}. {label}
              </p>
            </button>
          ))}
        </div>

        <div className="rounded-3xl border border-[#032B22]/10 bg-white p-6 shadow-xl sm:p-10 dark:border-white/10 dark:bg-[#0A1C17]">
          <h2 className="mb-6 font-display text-xl font-bold text-[#032B22] dark:text-white">
            Step {step + 1}: {STEPS[step]}
          </h2>

          {step === 0 && (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="text-xs font-semibold text-[#64748B]">
                Brand
                <select
                  value={brand}
                  onChange={(e) => setBrand(e.target.value)}
                  className="mt-1.5 h-12 w-full rounded-xl border border-[#032B22]/15 bg-[#FAFAF7] px-3 text-sm text-[#101614] outline-none dark:border-white/15 dark:bg-[#071410] dark:text-white"
                >
                  {BRANDS.map((b) => (
                    <option key={b.id} value={b.name}>{b.name}</option>
                  ))}
                </select>
              </label>
              <label className="text-xs font-semibold text-[#64748B]">
                Model Name *
                <input
                  required
                  type="text"
                  value={model}
                  onChange={(e) => setModel(e.target.value)}
                  placeholder="e.g. RAV4 Limited, C300, Atto 3"
                  className="mt-1.5 h-12 w-full rounded-xl border border-[#032B22]/15 bg-[#FAFAF7] px-4 text-sm text-[#101614] outline-none dark:border-white/15 dark:bg-[#071410] dark:text-white"
                />
              </label>
              <label className="text-xs font-semibold text-[#64748B]">
                Manufacturing Year
                <input
                  type="number"
                  min={1995}
                  max={2026}
                  value={year}
                  onChange={(e) => setYear(Number(e.target.value))}
                  className="mt-1.5 h-12 w-full rounded-xl border border-[#032B22]/15 bg-[#FAFAF7] px-4 text-sm text-[#101614] outline-none dark:border-white/15 dark:bg-[#071410] dark:text-white"
                />
              </label>
              <label className="text-xs font-semibold text-[#64748B]">
                Body Category
                <select
                  value={category}
                  onChange={(e) => {
                    const nextCat = e.target.value as VehicleCategory;
                    setCategory(nextCat);
                    const match = PRESET_IMAGES.find((p) => p.category === nextCat);
                    if (match && !image.startsWith('data:')) {
                      setImage(match.url);
                    }
                  }}
                  className="mt-1.5 h-12 w-full rounded-xl border border-[#032B22]/15 bg-[#FAFAF7] px-3 text-sm text-[#101614] outline-none dark:border-white/15 dark:bg-[#071410] dark:text-white"
                >
                  {['SUV', 'Sedan', 'Hatchback', 'Coupe', 'Convertible', 'Pickup', 'Van', 'Truck', 'Luxury', 'Electric', 'Hybrid', 'Commercial'].map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </label>
            </div>
          )}

          {step === 1 && (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="text-xs font-semibold text-[#64748B]">
                Fuel Type
                <select
                  value={fuelType}
                  onChange={(e) => setFuelType(e.target.value as Vehicle['fuelType'])}
                  className="mt-1.5 h-12 w-full rounded-xl border border-[#032B22]/15 bg-[#FAFAF7] px-3 text-sm dark:border-white/15 dark:bg-[#071410] dark:text-white"
                >
                  {['Petrol', 'Diesel', 'Electric', 'Hybrid', 'Plug-in Hybrid'].map((f) => (
                    <option key={f} value={f}>{f}</option>
                  ))}
                </select>
              </label>
              <label className="text-xs font-semibold text-[#64748B]">
                Transmission
                <select
                  value={transmission}
                  onChange={(e) => setTransmission(e.target.value as Vehicle['transmission'])}
                  className="mt-1.5 h-12 w-full rounded-xl border border-[#032B22]/15 bg-[#FAFAF7] px-3 text-sm dark:border-white/15 dark:bg-[#071410] dark:text-white"
                >
                  <option value="Automatic">Automatic</option>
                  <option value="Manual">Manual</option>
                </select>
              </label>
              <label className="text-xs font-semibold text-[#64748B]">
                Engine
                <input
                  type="text"
                  value={engine}
                  onChange={(e) => setEngine(e.target.value)}
                  className="mt-1.5 h-12 w-full rounded-xl border border-[#032B22]/15 bg-[#FAFAF7] px-4 text-sm dark:border-white/15 dark:bg-[#071410] dark:text-white"
                />
              </label>
              <label className="text-xs font-semibold text-[#64748B]">
                Horsepower / Drivetrain
                <div className="mt-1.5 grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={horsepower}
                    onChange={(e) => setHorsepower(e.target.value)}
                    className="h-12 rounded-xl border border-[#032B22]/15 bg-[#FAFAF7] px-3 text-sm dark:border-white/15 dark:bg-[#071410] dark:text-white"
                  />
                  <select
                    value={drivetrain}
                    onChange={(e) => setDrivetrain(e.target.value)}
                    className="h-12 rounded-xl border border-[#032B22]/15 bg-[#FAFAF7] px-3 text-sm dark:border-white/15 dark:bg-[#071410] dark:text-white"
                  >
                    <option>FWD</option>
                    <option>RWD</option>
                    <option>AWD</option>
                    <option>4WD</option>
                  </select>
                </div>
              </label>
            </div>
          )}

          {step === 2 && (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="text-xs font-semibold text-[#64748B]">
                Condition
                <select
                  value={condition}
                  onChange={(e) => setCondition(e.target.value as Vehicle['condition'])}
                  className="mt-1.5 h-12 w-full rounded-xl border border-[#032B22]/15 bg-[#FAFAF7] px-3 text-sm dark:border-white/15 dark:bg-[#071410] dark:text-white"
                >
                  <option>Brand New</option>
                  <option>Foreign Used</option>
                  <option>Locally Used</option>
                  <option>Certified Pre-Owned</option>
                </select>
              </label>
              <label className="text-xs font-semibold text-[#64748B]">
                Mileage (km)
                <input
                  type="number"
                  min={0}
                  value={mileageKm}
                  onChange={(e) => setMileageKm(Number(e.target.value))}
                  className="mt-1.5 h-12 w-full rounded-xl border border-[#032B22]/15 bg-[#FAFAF7] px-4 text-sm dark:border-white/15 dark:bg-[#071410] dark:text-white"
                />
              </label>
              <label className="text-xs font-semibold text-[#64748B]">
                Location
                <select
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="mt-1.5 h-12 w-full rounded-xl border border-[#032B22]/15 bg-[#FAFAF7] px-3 text-sm dark:border-white/15 dark:bg-[#071410] dark:text-white"
                >
                  {ETHIOPIAN_LOCATIONS.filter((l) => l !== 'All Locations').map((l) => (
                    <option key={l} value={l}>{l}</option>
                  ))}
                </select>
              </label>
              <label className="text-xs font-semibold text-[#64748B]">
                Exterior Color
                <input
                  type="text"
                  value={exteriorColor}
                  onChange={(e) => setExteriorColor(e.target.value)}
                  className="mt-1.5 h-12 w-full rounded-xl border border-[#032B22]/15 bg-[#FAFAF7] px-4 text-sm dark:border-white/15 dark:bg-[#071410] dark:text-white"
                />
              </label>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-5">
              <div className="overflow-hidden rounded-2xl border border-[#032B22]/10 bg-[#032B22]">
                <img src={image} alt="Vehicle preview" className="h-60 w-full object-cover" />
              </div>
              <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-[#065F46] bg-[#065F46]/5 py-4 text-xs font-semibold text-[#065F46] dark:text-[#F5C451]">
                <ImagePlus className="h-4 w-4" />
                Upload Your Own Vehicle Photo (Max 3MB)
                <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
              </label>
              <div>
                <p className="mb-3 text-xs font-semibold text-[#64748B] dark:text-white/70">
                  Or pick a showroom sample image (all {PRESET_IMAGES.length} vehicle types):
                </p>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                  {PRESET_IMAGES.map((p) => {
                    const isSelected = image === p.url && category === p.category;
                    return (
                      <button
                        key={p.category}
                        type="button"
                        onClick={() => {
                          setImage(p.url);
                          setCategory(p.category);
                        }}
                        className={`group relative overflow-hidden rounded-xl border-2 text-left transition ${
                          isSelected
                            ? 'border-[#D4AF37] ring-2 ring-[#D4AF37]/30'
                            : 'border-[#032B22]/10 opacity-85 hover:border-[#D4AF37]/60 hover:opacity-100 dark:border-white/15'
                        }`}
                      >
                        <img
                          src={p.url}
                          alt={p.label}
                          loading="lazy"
                          className="h-20 w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                        <div className="flex items-center justify-between gap-1 bg-white px-2.5 py-1.5 dark:bg-[#071410]">
                          <span className="truncate text-[11px] font-semibold text-[#032B22] dark:text-white">
                            {p.label}
                          </span>
                          {isSelected && (
                            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#D4AF37]" />
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-4">
              <label className="block text-xs font-semibold text-[#64748B]">
                Asking Price (ETB) *
                <input
                  type="number"
                  min={100000}
                  step={50000}
                  value={priceETB}
                  onChange={(e) => setPriceETB(Number(e.target.value))}
                  className="mt-1.5 h-12 w-full rounded-xl border border-[#032B22]/15 bg-[#FAFAF7] px-4 font-display text-lg font-bold text-[#032B22] outline-none dark:border-white/15 dark:bg-[#071410] dark:text-[#F5C451]"
                />
              </label>
              <p className="text-sm font-semibold text-[#065F46] dark:text-[#10B981]">
                Formatted: {formatETB(priceETB, lang)}
              </p>
              <label className="block text-xs font-semibold text-[#64748B]">
                Vehicle Description
                <textarea
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#032B22]/15 bg-[#FAFAF7] p-4 text-sm outline-none dark:border-white/15 dark:bg-[#071410] dark:text-white"
                />
              </label>
            </div>
          )}

          {step === 5 && (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="text-xs font-semibold text-[#64748B]">
                Seller / Dealership Name *
                <input
                  required
                  type="text"
                  value={sellerName}
                  onChange={(e) => setSellerName(e.target.value)}
                  placeholder="Full name or showroom"
                  className="mt-1.5 h-12 w-full rounded-xl border border-[#032B22]/15 bg-[#FAFAF7] px-4 text-sm outline-none dark:border-white/15 dark:bg-[#071410] dark:text-white"
                />
              </label>
              <label className="text-xs font-semibold text-[#64748B]">
                Contact Phone (Ethiopia) *
                <input
                  required
                  type="tel"
                  value={sellerPhone}
                  onChange={(e) => setSellerPhone(e.target.value)}
                  placeholder="+251 911 000 000"
                  className="mt-1.5 h-12 w-full rounded-xl border border-[#032B22]/15 bg-[#FAFAF7] px-4 text-sm outline-none dark:border-white/15 dark:bg-[#071410] dark:text-white"
                />
              </label>
            </div>
          )}

          {step === 6 && (
            <div className="space-y-5">
              <div className="flex flex-col gap-5 rounded-2xl bg-[#F1F5F4] p-5 sm:flex-row dark:bg-white/5">
                <img src={image} alt="Summary" className="h-32 w-full rounded-xl object-cover sm:w-48" />
                <div>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#065F46] dark:text-[#10B981]">
                    <ShieldCheck className="h-4 w-4" /> Ready to Publish (Pending Verification)
                  </span>
                  <h3 className="mt-1 font-display text-xl font-bold text-[#032B22] dark:text-white">
                    {year} {brand} {model}
                  </h3>
                  <p className="mt-1 font-display text-lg font-bold text-[#065F46] tabular-nums dark:text-[#F5C451]">
                    {formatETB(priceETB, lang)}
                  </p>
                  <p className="mt-1 text-xs text-[#64748B]">
                    {mileageKm.toLocaleString()} km · {fuelType} · {transmission} · {location}
                  </p>
                </div>
              </div>
              <p className="flex items-center gap-2 text-xs text-[#64748B]">
                <CheckCircle2 className="h-4 w-4 text-[#10B981]" />
                Publishing adds this car live to the <strong>Main Page</strong>, <strong>Marketplace</strong>, and <strong>Customer Portal</strong> so buyers can view & pay for it immediately.
              </p>
            </div>
          )}

          {/* Footer Buttons */}
          <div className="mt-8 flex items-center justify-between border-t border-[#032B22]/8 pt-6 dark:border-white/10">
            <button
              type="button"
              disabled={step === 0}
              onClick={() => setStep((s) => s - 1)}
              className="inline-flex items-center gap-2 rounded-full border border-[#032B22]/15 px-5 py-2.5 text-sm font-semibold text-[#032B22] disabled:opacity-40 dark:border-white/20 dark:text-white"
            >
              <ArrowLeft className="h-4 w-4" /> Back
            </button>

            {step < STEPS.length - 1 ? (
              <button
                type="button"
                disabled={!canProceed()}
                onClick={() => setStep((s) => s + 1)}
                className="inline-flex items-center gap-2 rounded-full bg-[#032B22] px-6 py-2.5 text-sm font-semibold text-[#F5C451] transition hover:bg-[#065F46] disabled:opacity-40"
              >
                Next Step <ArrowRight className="h-4 w-4" />
              </button>
            ) : !user ? (
              <button
                type="button"
                onClick={() => setAuthModalMode('signup')}
                className="inline-flex items-center gap-2 rounded-full bg-[#032B22] px-7 py-3 text-sm font-bold text-[#F5C451] shadow-md transition hover:bg-[#065F46]"
              >
                Register / Login as Seller to Publish
              </button>
            ) : (
              <button
                type="button"
                onClick={handlePublish}
                className="inline-flex items-center gap-2 rounded-full bg-[#D4AF37] px-7 py-3 text-sm font-bold text-[#032B22] shadow-md transition hover:bg-[#F5C451]"
              >
                Publish Vehicle to Main Page
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
