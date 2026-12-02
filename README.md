# Junoxen — Premium Digital Agency Website Prototype

High-fidelity, interactive multi-page Next.js App Router prototype for **Junoxen** (`https://junoxen.com/`), covering Digital Marketing, SEO, Paid Ads, Web & App Engineering, Branding, IT Consulting, Virtual Admin, and UAE Company Formation across **India**, **Australia**, and the **UAE**.

## Tech Stack

- **Core**: Next.js 16 (App Router), React 19, TypeScript (strict), Tailwind CSS v4
- **Motion & 3D**: GSAP + ScrollTrigger, Lenis smooth scroll, Framer Motion, Three.js / React Three Fiber
- **Carousels & Icons**: Swiper.js, Lucide React
- **Forms & Validation**: React Hook Form + Zod

## Local Setup & Launch

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

### Quality Checks

```bash
npx tsc --noEmit
npm run lint
npm run build
```

## Architecture

- `src/app/` — App Router pages, dynamic routes (`/services/[slug]`, `/portfolio/[slug]`, `/case-studies/[slug]`, `/industries/[slug]`, `/blog/[slug]`), `robots.ts`, `sitemap.ts`, `not-found.tsx`
- `src/components/home/` — 18-section homepage modules
- `src/components/services/` — Service-specific hero visuals and region-aware indicative pricing
- `src/components/tools/` — Interactive Project Estimator, Growth Calculator, Website Health Checker (demo), Live Website Demos, and Lead Capture Form
- `src/components/layout/` — Header (mega menu, regional selector, mobile drawer), Footer, Floating Utilities (original WhatsApp button + Demo Assistant + Back-to-Top), Cookie Banner
- `src/data/` — Strongly typed local CMS-ready data layer
- `src/lib/integrations.ts` — Integration boundaries for Headless WordPress, Zoho CRM, GA4/GTM, and Email notifications

## Prototype & Production Notes

- **Prototype Indexing Protection**: `robots.ts` disallows crawling (`Disallow: /`) and `src/lib/seo.ts` sets `noindex, nofollow` until production launch.
- **Demonstration Data**: Concept portfolio items, illustrative analytics, sample testimonials, the Website Health Checker, and the Junoxen Assistant run on local demonstration data.
- **Before Production Launch**:
  1. Connect `submitLeadToCRM` in `src/lib/integrations.ts` to live Zoho CRM / Email API routes.
  2. Configure GA4 / GTM container IDs in `trackAnalyticsEvent`.
  3. Remove `noindex, nofollow` in `src/lib/seo.ts` and update `src/app/robots.ts`.
