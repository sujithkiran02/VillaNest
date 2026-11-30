# VillaNest — Luxury Real Estate Frontend (React + Tailwind CSS)

A production-grade, highly responsive, dynamic real estate web application built to replicate the luxury aesthetic, typography, and micro-interactions of **[VillaNest](https://villanest.webflow.io/)** and the reference video walk-through.

---

## 🌟 Dynamic Features (Matching the Walk-Through Video)

1. **Floating Pill Navigation**:
   - Fixed header with smooth backdrop-blur glass effect on scroll.
   - Dropdown exploration menu, mobile drawer, and instant "Free Valuation" modal trigger.
2. **Hero Balcony Stage**:
   - Layered visual depth with tropical villa ocean panorama, woman in orange gown, glass balustrade railing, and display typography (`Fraunces` serif).
3. **About VillaNest & Interactive Split Architecture**:
   - Satisfaction rating avatar pill (`98%`).
   - Interactive draggable before/after slider comparing twilight villa exterior with custom interior lighting.
4. **Why Austin Chooses VillaNest**:
   - Architectural card stack with dark glass feature overlays.
   - Live metrics counters (`238` Homes sold in 2026, `12` Local agents, `< 24h` Reply time).
5. **Featured Listings Showcase**:
   - Instant category filtering without reloads (`All`, `For Sale`, `For Rent`, `Houses`, `Townhouses`, `Farmhouses`).
   - Full property spec cards with terracotta chips (`Beds`, `Baths`, `Sq ft`) and pricing.
   - Quick-view modal with gallery and tour booking trigger.
6. **Interactive Neighborhood Map (Video 25s–32s)**:
   - Custom SVG vector cartographic canvas with roads, water curves, and grid.
   - 5 interactive location pins (`Westlake Hills`, `Barton Creek`, `Downtown Austin`, `Round Rock`, `Lakeway`).
   - Dynamic popup preview cards with photos, home/villa counts, and direct links.
7. **4-Step Services Carousel (Video 35s & 60s)**:
   - Horizontal slider with animated progress indicator (`01` to `04`).
   - Real-time bullet checklists with orange badges and KPI counters (`< 2h response`, `0% markup`).
8. **Local Agents Directory**:
   - Territory coverage, titles, licensed status, and one-click direct phone/email triggers.
9. **Mobile Client Portal Mockup**:
   - Smartphone mockup with live net payout metrics, ticket status, and direct manager chat.
10. **3D Frosted Glass Testimonials (Video 45s)**:
    - Focused active review card with 5-star ratings, flanked by blurred translucent neighbor cards with rotation.
11. **FAQ Accordion**:
    - Smooth expandable questions and answers with a dedicated help card.
12. **Full-Bleed Aerial Drone Video CTA (Video 50s)**:
    - High-definition aerial background video with interactive `Play / Pause` toggle button.
13. **Dark Branded Mega Footer**:
    - Contact directory, orange bullet points, social links, and massive bottom `VillaNest` watermark.
14. **Valuation & Tour Booking Modal**:
    - Multi-purpose inquiry modal supporting both free property valuations and private viewings.

---

## 🛠️ Tech Stack

* **Framework**: React 18 + TypeScript + Vite
* **Styling**: Tailwind CSS
* **Animations**: Framer Motion
* **Icons**: Lucide React
* **Typography**: Fraunces (Serif) & Manrope (Sans-Serif) via Google Fonts

---

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for Production
```bash
npm run build
```

---

## 📂 Project Architecture

```
src/
├── assets/                        # Locally bundled optimized WebP imagery & heroes
├── components/
│   ├── about/                     # About page components (Story timeline, Promises, Team)
│   ├── contact/                   # Contact page components (Hero, Form, Austin Offices)
│   ├── layout/
│   │   ├── Navbar.tsx             # Floating pill navigation & mobile drawer
│   │   └── Footer.tsx             # Mega footer with branded watermark
│   ├── properties/                # Properties catalog, filters & detail view
│   ├── sections/                  # Homepage editorial sections (Hero, Map, Testimonials, FAQ)
│   ├── services/                  # Services stack deck, comparison table & owner results
│   ├── ui/                        # Reusable luxury UI primitives (Badge, Button, Modals)
│   └── valuation/                 # Free Valuation page components & multi-step valuation track
├── data/                          # Strongly-typed real estate & properties metadata
├── pages/                         # Dedicated page views (Properties, Contact, Valuation, etc.)
├── types/                         # TypeScript interfaces
├── App.tsx                        # Root application view router & scroll restoration
└── main.tsx                       # Entry point
```
