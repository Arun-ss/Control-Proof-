# PACT — Privacy-Aware Collaborative Threat Intelligence

A complete, ready-to-run Next.js project: a marketing site in front of a
full SOC dashboard.

## Run it

```
npm install
npm run dev
```

Then open http://localhost:3000 for the marketing site, and click
**Open the dashboard** (or go straight to `/dashboard`) for the product —
start with **Anonymous Matching** in the sidebar, the flagship feature.

## What's inside

- Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4
- `lucide-react` for icons
- Hand-built SVG charts and diagrams (no charting/animation library dependency)
- A dark, animated marketing site at `/` — hero, how-it-works, feature grid,
  a live-data stats band, an in-page dashboard preview, and a security section
- The dark, enterprise SOC-style dashboard at `/dashboard`, across 9 pages:
  Dashboard, Organizations, Threat Intelligence, Indicators, Anonymous
  Matching, Campaigns, Alerts, Analytics, Settings

## Structure

```
app/
  page.tsx              marketing site (/)
  layout.tsx             root layout — fonts + html/body shell only
  dashboard/
    layout.tsx            Sidebar + Header chrome for the product
    page.tsx               dashboard home (/dashboard)
    organizations/ …       one folder per dashboard page
components/
  marketing/              landing page sections (Hero, HowItWorks, Features,
                          StatsBand, ProductPreview, Security, CTA, Footer,
                          plus Reveal/CountUp scroll-animation helpers)
  Sidebar.tsx, Header.tsx, tables, badges, modals, charts — dashboard chrome
lib/types.ts              domain types (Organization, Threat, Indicator, Campaign, Alert)
lib/mock-data.ts          all demo data, isolated so it can later be swapped for
                          real MongoDB queries without touching any component.
                          The marketing site's stats band reads from here too,
                          so the numbers on the landing page never drift from
                          what's actually in the dashboard.
lib/utils.ts               date formatting + demo blind-fingerprint generator
```

## Notes on the marketing site

- Scroll-triggered reveals and the stat counters are done with a small
  `IntersectionObserver`-based `Reveal`/`CountUp` pair in
  `components/marketing/` — no animation library dependency.
- All motion respects `prefers-reduced-motion`.
- The dashboard preview in the "real thing" section renders the actual
  `StatCard`, `LineChart` and `DonutChart` components from the dashboard,
  not a static image, so it can't drift out of sync with the real product.

## Next step: MongoDB

Everything currently reads from `lib/mock-data.ts`. To wire up MongoDB,
replace the exported arrays there with functions that query your
collections (e.g. `getOrganizations()`, `getThreats()`), matching the same
shapes defined in `lib/types.ts`. No component changes required.
