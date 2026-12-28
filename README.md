# AutoNexa — Enterprise Automotive & Intelligent Mobility Platform

> **Find It. Drive It. Own It.** · Driving the Next Generation.  
> **Brand Positioning:** Automotive. Technology. Mobility.

## Phase 1 — Foundation & Premium Homepage

This repository currently implements **Phase 1** of the AutoNexa ecosystem:
- **Refined Luxury Visual Identity:** Midnight Emerald (`#032B22`), Royal Emerald (`#065F46`), Deep Forest (`#064E3B`), Champagne Gold (`#D4AF37`), Bright Gold (`#F5C451`), Carbon Black (`#101614`), Pearl White (`#FAFAF7`), light & dark mode support.
- **Typography:** Space Grotesk / Manrope headlines, Inter body with tabular numbers, and Noto Sans Ethiopic for Amharic.
- **Bilingual Localization (EN / አማ):** Persistent English & Amharic language switcher with ETB currency formatting.
- **Sticky Navigation Header:** Transparent-to-solid transition, Services mega menu, favorites/compare badges, notifications preview, theme toggle, auth triggers, and mobile drawer.
- **Cinematic Hero Carousel:** Bespoke generated automotive imagery, slow zoom, headline reveal, floating spec card, and carousel controls.
- **Floating 4-Tab Intelligent Search:** Buy a Vehicle, Sell a Vehicle, Book a Test Drive, and Track Delivery (with demo shipment lookup).
- **Complete Homepage Sections:** 10 Automotive Services, filterable Featured Vehicles grid with verified badges & inspection scores, Shop by Brand, AutoNexa Logistics nationwide delivery estimator & 7-stage lifecycle, EV Mobility spotlight, Corporate Fleet & Dealer Network cards, Trust & Security pillars, Sell CTA, Insights, FAQ accordion, Newsletter, and Footer.
- **Interactive Modals:** Vehicle Detail modal with live financing estimate slider, Side-by-Side Comparison drawer (up to 4 vehicles), Auth modal, Platform Demo roadmap modal, and toast notifications.

## Demo Data Notice

All vehicle listings, prices, shipment statuses, carrier assignments, and financial rates shown in Phase 1 are **representative sample/demo data**. No real GPS tracking, payment processing, or backend authentication is active yet.

## Development Commands

```bash
npm install
npm run dev
npm run typecheck
npm run build
```

## Planned Monorepo & Next Phases

- **Phase 2:** Dedicated Marketplace, full Vehicle Detail pages, 7-step Seller Wizard, Brand Inventory pages.
- **Phase 3:** NestJS REST API, PostgreSQL + Prisma ORM, Argon2id auth, RBAC & tenant isolation.
- **Phase 4:** Customer, Dealership, Corporate Fleet, Logistics & Admin Portals.
- **Phase 5:** Chapa, Telebirr, CBE Birr & Bank Transfer sandbox integrations with server-verified callbacks.
- **Phase 6:** AutoNexa AI natural-language search, explainable price estimates & analytics.
- **Phase 7:** Full E2E, responsive, accessibility (WCAG 2.2 AA), security & production verification.
