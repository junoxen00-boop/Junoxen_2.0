import type { IndustryItem } from "@/types";

export const INDUSTRIES: IndustryItem[] = [
  {
    slug: "healthcare",
    name: "Healthcare Providers",
    shortName: "Healthcare",
    summary:
      "Patient-centric digital platforms, local medical SEO, and compliant booking journeys for clinics, specialists, and multi-location health groups.",
    regions: ["IN", "AU", "AE"],
    challenges: [
      "Low visibility in local map packs when patients search urgently",
      "Outdated booking portals causing high appointment drop-off",
      "Strict trust and clarity requirements across medical communications",
    ],
    solutions: [
      "Local & medical-intent SEO architecture with structured schema",
      "Fast, accessible patient booking flows with clear practitioner profiles",
      "Targeted Google Search campaigns for high-value treatments",
    ],
    recommendedServices: ["seo", "website-development", "google-ads"],
    illustrativeImpact: "Illustrative target: 2.4x increase in qualified patient enquiries",
  },
  {
    slug: "dental",
    name: "Dental Clinics",
    shortName: "Dental",
    summary:
      "High-converting cosmetic and family dental websites paired with hyper-local Google Ads and Meta retargeting.",
    regions: ["AU", "IN", "AE"],
    challenges: [
      "High cost-per-click on generic dental keywords without landing page alignment",
      "Difficulty attracting high-value implant, aligner, and cosmetic enquiries",
    ],
    solutions: [
      "Treatment-specific landing pages with before/after educational modules",
      "Geo-fenced Google Ads & Meta retargeting with call tracking",
    ],
    recommendedServices: ["google-ads", "website-development", "meta-ads"],
    illustrativeImpact: "Illustrative target: 38% lower cost per booked consultation",
  },
  {
    slug: "ndis-disability-services",
    name: "NDIS & Disability Services",
    shortName: "NDIS & Disability",
    summary:
      "WCAG-accessible websites, participant referral funnels, and community-focused digital presence for Australian NDIS providers.",
    regions: ["AU"],
    challenges: [
      "Websites failing accessibility standards for participants and support coordinators",
      "Unclear service eligibility and referral submission workflows",
    ],
    solutions: [
      "WCAG 2.2 AA compliant, high-contrast, screen-reader friendly web builds",
      "Streamlined Support Coordinator referral forms and regional service pages",
    ],
    recommendedServices: ["website-development", "seo", "virtual-admin"],
    illustrativeImpact: "Illustrative target: WCAG AA compliance + faster referral intake",
  },
  {
    slug: "home-care",
    name: "Home Care & Aged Care",
    shortName: "Home Care",
    summary:
      "Warm, trustworthy digital experiences and family-oriented search campaigns for in-home care organisations.",
    regions: ["AU", "IN"],
    challenges: [
      "Families researching care options feel overwhelmed by clinical jargon",
      "Missed enquiry follow-ups due to manual administrative triage",
    ],
    solutions: [
      "Empathetic editorial UX with clear care-package comparisons",
      "Virtual admin intake support and automated CRM enquiry routing",
    ],
    recommendedServices: ["content-marketing", "website-development", "virtual-admin"],
    illustrativeImpact: "Illustrative target: 2x faster family enquiry response time",
  },
  {
    slug: "interior-design",
    name: "Interior Design Studios",
    shortName: "Interior Design",
    summary:
      "Editorial portfolio websites, visual storytelling, and affluent homeowner acquisition via Meta & Pinterest-style creative.",
    regions: ["IN", "AE", "AU"],
    challenges: [
      "Generic gallery templates that fail to convey bespoke architectural craft",
      "Attracting budget-qualified turnkey residential and commercial projects",
    ],
    solutions: [
      "Bespoke editorial portfolio architecture with interactive project estimators",
      "High-aesthetic Meta Ads & Instagram Reels creative funnels",
    ],
    recommendedServices: ["branding", "website-development", "meta-ads"],
    illustrativeImpact: "Illustrative target: Higher average project ticket size",
  },
  {
    slug: "real-estate",
    name: "Real Estate & Property",
    shortName: "Real Estate",
    summary:
      "Property showcase portals, investor lead generation, and international buyer campaigns for India and UAE developers.",
    regions: ["AE", "IN", "AU"],
    challenges: [
      "High volume of unqualified portal leads with poor CRM follow-up",
      "Need for bilingual/multi-currency presentation for overseas investors",
    ],
    solutions: [
      "Interactive project microsites with floorplan explorers & ROI calculators",
      "Zoho CRM integration + qualified Google & Meta investor campaigns",
    ],
    recommendedServices: ["google-ads", "meta-ads", "uae-company-formation"],
    illustrativeImpact: "Illustrative target: 3x improvement in lead-to-viewing rate",
  },
  {
    slug: "professional-services",
    name: "Professional Services",
    shortName: "Professional Services",
    summary:
      "Authority positioning, thought-leadership SEO, and operational virtual support for legal, accounting, and consulting firms.",
    regions: ["IN", "AU", "AE"],
    challenges: [
      "Over-reliance on referrals without predictable inbound digital pipeline",
      "Fragmented brand identity across proposals, web, and LinkedIn",
    ],
    solutions: [
      "Executive LinkedIn & content marketing systems",
      "Sharp corporate web presence + virtual admin back-office support",
    ],
    recommendedServices: ["branding", "content-marketing", "virtual-admin"],
    illustrativeImpact: "Illustrative target: Consistent inbound B2B consultation pipeline",
  },
  {
    slug: "retail-ecommerce",
    name: "Retail & E-Commerce",
    shortName: "E-Commerce",
    summary:
      "Conversion-engineered storefronts, Shopping Ads, and retention automation for D2C and multi-channel retailers.",
    regions: ["IN", "AE", "AU"],
    challenges: [
      "Rising customer acquisition costs and low checkout conversion on mobile",
      "Disconnected inventory, analytics, and ad attribution",
    ],
    solutions: [
      "Sub-second mobile storefronts with frictionless checkout",
      "Full-funnel Meta dynamic product ads + Google Shopping optimisation",
    ],
    recommendedServices: ["website-development", "meta-ads", "google-ads"],
    illustrativeImpact: "Illustrative target: +32% mobile checkout completion",
  },
  {
    slug: "startups",
    name: "Start-ups & Founders",
    shortName: "Start-ups",
    summary:
      "Zero-to-one brand identity, MVP web/mobile apps, and lean growth sprints built for speed and investor readiness.",
    regions: ["IN", "AE", "AU"],
    challenges: [
      "Need to launch credible brand, product, and traction channel on lean budgets",
      "Juggling multiple disconnected freelancers across design, code, and ads",
    ],
    solutions: [
      "Unified product + growth squad covering branding, MVP app, and launch ads",
      "Scalable Next.js & Flutter architecture ready for rapid iteration",
    ],
    recommendedServices: ["app-development", "branding", "digital-marketing"],
    illustrativeImpact: "Illustrative target: 6–8 week MVP & go-to-market launch",
  },
  {
    slug: "corporate-organisations",
    name: "Corporate Organisations",
    shortName: "Corporate",
    summary:
      "Enterprise IT consulting, multi-region web ecosystems, and cross-border expansion support including UAE setup.",
    regions: ["IN", "AE", "AU"],
    challenges: [
      "Legacy web infrastructure slowing down marketing agility",
      "Complex regional expansion requiring IT, compliance, and brand alignment",
    ],
    solutions: [
      "Headless CMS & Next.js enterprise architecture",
      "IT consulting, cloud modernisation, and UAE market-entry advisory",
    ],
    recommendedServices: ["it-consulting", "website-development", "uae-company-formation"],
    illustrativeImpact: "Illustrative target: Unified multi-region digital governance",
  },
];
