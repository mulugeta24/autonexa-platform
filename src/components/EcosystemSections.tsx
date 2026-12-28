import React, { useState } from 'react';
import {
  ArrowRight,
  Building2,
  ChevronDown,
  FileText,
  Layers,
  Mail,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react';
import { FAQS, INSIGHTS } from '../data/mockData';
import { useApp } from '../context/AppContext';

export const EcosystemSections: React.FC = () => {
  const { notify, setAuthModalMode, setSearchFilters } = useApp();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [email, setEmail] = useState('');

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      notify('Please enter a valid email address.', 'warning');
      return;
    }
    notify('Subscribed to AutoNexa demo product updates.', 'success');
    setEmail('');
  };

  return (
    <>
      {/* EV Discovery Spotlight */}
      <section id="ev-discovery" className="py-24 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="overflow-hidden rounded-3xl border border-[#032B22]/10 bg-white shadow-sm dark:border-[#D4AF37]/20 dark:bg-[#0A1C17]">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="relative min-h-[300px] lg:col-span-6">
                <img
                  src="/images/hero-ev.jpg"
                  alt="Electric Vehicle Showroom"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#032B22]/60 to-transparent lg:hidden" />
              </div>
              <div className="flex flex-col justify-center p-8 sm:p-12 lg:col-span-6">
                <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#10B981]/12 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#065F46] dark:text-[#10B981]">
                  <Zap className="h-3.5 w-3.5" />
                  Electric Mobility Hub
                </span>
                <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#032B22] sm:text-4xl dark:text-white">
                  Built for Ethiopia’s Rapid Shift to Electric Vehicles
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#64748B] dark:text-white/65">
                  Explore verified electric sedans and SUVs from BYD, Hyundai, and Volkswagen with
                  transparent battery health reports, range specs, and home-charging readiness notes.
                </p>
                <div className="mt-6 grid grid-cols-3 gap-3">
                  {[
                    { k: 'Avg. Range', v: '480–520 km' },
                    { k: 'Inspection', v: 'Battery Health' },
                    { k: 'Emissions', v: 'Zero Tailpipe' },
                  ].map((stat) => (
                    <div key={stat.k} className="rounded-xl bg-[#F1F5F4] p-3 dark:bg-white/5">
                      <p className="text-[10.5px] text-[#64748B] dark:text-white/55">{stat.k}</p>
                      <p className="mt-1 text-xs font-bold text-[#032B22] dark:text-[#F5C451]">{stat.v}</p>
                    </div>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSearchFilters((p) => ({ ...p, fuelType: 'Electric', brand: 'All Brands', query: '' }));
                    document.getElementById('featured')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="mt-7 inline-flex w-fit items-center gap-2 rounded-full bg-[#032B22] px-6 py-3 text-sm font-semibold text-[#F5C451] transition hover:bg-[#065F46] hover:text-white"
                >
                  Browse Electric Vehicles
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Corporate Fleet & Dealer Network */}
      <section id="fleet" className="bg-[#F1F5F4]/65 py-24 sm:py-28 dark:bg-[#0A1814]/80">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Enterprise Fleet Card */}
            <div className="rounded-3xl border border-[#032B22]/10 bg-white p-8 sm:p-10 dark:border-white/10 dark:bg-[#0B1E18]">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#032B22] text-[#F5C451]">
                <Layers className="h-6 w-6" />
              </span>
              <span className="mt-5 block text-[11px] font-bold uppercase tracking-[0.2em] text-[#065F46] dark:text-[#D4AF37]">
                AutoNexa Fleet · B2B & NGO
              </span>
              <h3 className="mt-2 font-display text-2xl font-bold text-[#032B22] sm:text-3xl dark:text-white">
                Enterprise Corporate Fleet Management
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#64748B] dark:text-white/65">
                Designed for banks, telecoms, construction firms, NGOs, and public institutions to manage
                procurement approvals, driver assignments, maintenance schedules, insurance, and fuel logs.
              </p>
              <ul className="mt-5 space-y-2 text-sm text-[#101614]/85 dark:text-white/80">
                <li>• Multi-level purchase & maintenance approval workflows</li>
                <li>• Department allocation & vehicle lifecycle tracking</li>
                <li>• Role-based tenant isolation for enterprise security</li>
              </ul>
              <button
                type="button"
                onClick={() => notify('Enterprise Fleet portal workspace is queued for Phase 4.', 'info')}
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#065F46] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#032B22]"
              >
                Request Corporate Demo
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            {/* Verified Dealer Network Card */}
            <div className="rounded-3xl border border-[#D4AF37]/30 bg-[#032B22] p-8 text-white sm:p-10">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#D4AF37]/15 text-[#F5C451]">
                <Building2 className="h-6 w-6" />
              </span>
              <span className="mt-5 block text-[11px] font-bold uppercase tracking-[0.2em] text-[#F5C451]">
                Dealership Operating System
              </span>
              <h3 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                Scale Your Dealership Across Multiple Branches
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/75">
                Onboard verified showrooms with centralized inventory sync, CRM lead pipelines,
                test-drive scheduling, staff RBAC permissions, and transparent analytics.
              </p>
              <ul className="mt-5 space-y-2 text-sm text-white/85">
                <li>• Multi-branch showroom inventory & bulk import</li>
                <li>• Verified dealer badge upon credential review</li>
                <li>• Integrated delivery requests & commission reporting</li>
              </ul>
              <button
                type="button"
                onClick={() => setAuthModalMode('signup')}
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#D4AF37] px-5 py-2.5 text-sm font-bold text-[#032B22] transition hover:bg-[#F5C451]"
              >
                Apply as a Verified Dealer
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose AutoNexa + Sell Your Vehicle CTA */}
      <section id="why-autonexa" className="py-24 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="mb-12 text-center">
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#065F46] dark:text-[#D4AF37]">
              How It Works & Trust Architecture
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#032B22] sm:text-4xl dark:text-white">
              Security, Verification & Transparency First
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {[
              {
                icon: ShieldCheck,
                title: '150-Point Inspection Standard',
                desc: 'Mechanical, chassis, electrical, and ownership paperwork verification workflows before final handover.',
              },
              {
                icon: Sparkles,
                title: 'AutoNexa AI Search Readiness',
                desc: 'Natural-language discovery and explainable price guidance clearly distinguished from verified listings.',
              },
              {
                icon: FileText,
                title: 'Server-Verified Payment Architecture',
                desc: 'Built for Chapa, Telebirr, CBE Birr, and bank transfer escrow with backend callback verification.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[#032B22]/8 bg-white p-7 dark:border-white/10 dark:bg-[#0A1C17]"
                >
                  <Icon className="h-6 w-6 text-[#D4AF37]" />
                  <h3 className="mt-4 font-display text-lg font-bold text-[#032B22] dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#64748B] dark:text-white/65">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Sell CTA Banner */}
          <div
            id="sell-cta"
            className="mt-16 flex flex-col items-start justify-between gap-6 rounded-3xl bg-gradient-to-r from-[#032B22] via-[#064E3B] to-[#032B22] p-8 text-white sm:p-12 lg:flex-row lg:items-center"
          >
            <div className="max-w-2xl">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#F5C451]">
                7-Step Verified Listing Workflow
              </span>
              <h3 className="mt-2 font-display text-2xl font-bold sm:text-3xl">
                Ready to Sell Your Vehicle With Confidence?
              </h3>
              <p className="mt-2 text-sm text-white/75">
                Submit vehicle details, condition photos, ownership documents, and pricing for review.
                The interactive 7-step seller wizard launches in Phase 2.
              </p>
            </div>
            <button
              type="button"
              onClick={() => notify('7-step Sell Your Vehicle workflow opens in Phase 2.', 'info')}
              className="shrink-0 rounded-full bg-[#D4AF37] px-7 py-3.5 text-sm font-bold text-[#032B22] shadow-lg transition hover:bg-[#F5C451]"
            >
              Start Selling Now
            </button>
          </div>
        </div>
      </section>

      {/* Insights & FAQ */}
      <section className="bg-[#F1F5F4]/65 py-24 sm:py-28 dark:bg-[#0A1814]/80">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="mb-10 flex items-end justify-between">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#065F46] dark:text-[#D4AF37]">
                Automotive Intelligence
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold text-[#032B22] dark:text-white">
                Insights & Guides
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {INSIGHTS.map((post) => (
              <article
                key={post.title}
                className="flex flex-col rounded-2xl border border-[#032B22]/8 bg-white p-6 transition hover:border-[#D4AF37]/50 dark:border-white/10 dark:bg-[#0B1E18]"
              >
                <span className="text-[10.5px] font-bold uppercase tracking-wider text-[#065F46] dark:text-[#F5C451]">
                  {post.category}
                </span>
                <h3 className="mt-2 font-display text-lg font-bold leading-snug text-[#032B22] dark:text-white">
                  {post.title}
                </h3>
                <p className="mt-2.5 text-sm text-[#64748B] dark:text-white/65">{post.excerpt}</p>
                <p className="mt-auto pt-4 text-xs text-[#64748B]/80 dark:text-white/45">
                  {post.date} · {post.readTime}
                </p>
              </article>
            ))}
          </div>

          {/* FAQ Accordion */}
          <div className="mx-auto mt-20 max-w-3xl">
            <h2 className="mb-8 text-center font-display text-3xl font-bold text-[#032B22] dark:text-white">
              Frequently Asked Questions
            </h2>
            <div className="space-y-3">
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={item.q}
                    className="overflow-hidden rounded-2xl border border-[#032B22]/8 bg-white dark:border-white/10 dark:bg-[#0B1E18]"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left font-display text-sm font-bold text-[#032B22] sm:text-base dark:text-white"
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#D4AF37] transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-[#032B22]/6 px-6 py-4 text-sm leading-relaxed text-[#64748B] dark:border-white/10 dark:text-white/70">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Newsletter */}
          <div className="mx-auto mt-20 max-w-2xl rounded-3xl border border-[#032B22]/10 bg-white p-8 text-center shadow-sm dark:border-[#D4AF37]/20 dark:bg-[#0B1E18]">
            <Mail className="mx-auto h-7 w-7 text-[#D4AF37]" />
            <h3 className="mt-3 font-display text-2xl font-bold text-[#032B22] dark:text-white">
              Stay Ahead of Ethiopia’s Mobility Shift
            </h3>
            <p className="mt-1.5 text-sm text-[#64748B] dark:text-white/65">
              Receive verified EV arrival alerts, platform release updates, and market insights.
            </p>
            <form onSubmit={handleNewsletter} className="mt-5 flex flex-col gap-2.5 sm:flex-row">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your work or personal email"
                className="h-12 flex-1 rounded-full border border-[#032B22]/15 bg-[#FAFAF7] px-5 text-sm outline-none focus:border-[#065F46] dark:border-white/15 dark:bg-[#071410] dark:text-white"
              />
              <button
                type="submit"
                className="h-12 rounded-full bg-[#032B22] px-6 text-sm font-semibold text-[#F5C451] transition hover:bg-[#065F46] hover:text-white"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
};
