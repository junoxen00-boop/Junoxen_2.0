import type { ProjectItem, CaseStudyItem } from "@/types";

export const PROJECTS: ProjectItem[] = [
  {
    slug: "aurelia-dental-studio",
    title: "Aurelia Dental Studio",
    industry: "Dental Clinics",
    category: "Website + Google Ads",
    isConceptDemo: true,
    summary:
      "Concept demonstration of a calm, high-trust cosmetic & implant dental platform with instant treatment-based booking.",
    challenge:
      "Dental clinics often lose high-value implant and aligner patients to cluttered templates with slow mobile booking.",
    solution:
      "Designed an editorial patient journey featuring treatment comparison cards, practitioner trust profiles, and 2-step mobile booking.",
    deliverables: ["Next.js Patient Portal", "Treatment Landing Pages", "Google Ads Funnel Concept"],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "GSAP"],
    accentColor: "#38bdf8",
    illustrativeMetrics: [
      { label: "Concept LCP Target", value: "1.1s" },
      { label: "Booking Steps", value: "2 Steps" },
      { label: "Accessibility", value: "WCAG AA" },
    ],
    previewUrlPath: "/demos?industry=dental",
  },
  {
    slug: "atelier-vasa-interiors",
    title: "Atelier Vasa Interiors",
    industry: "Interior Design",
    category: "Branding + Editorial Web",
    isConceptDemo: true,
    summary:
      "Concept demonstration for a luxury residential and commercial interior architecture practice across Dubai and Mumbai.",
    challenge:
      "Standard portfolio grids fail to communicate material texture, spatial storytelling, and turnkey project scope.",
    solution:
      "Crafted an asymmetrical editorial layout with full-bleed project lookbooks and an integrated turnkey budget estimator.",
    deliverables: ["Visual Identity System", "Editorial Portfolio Web", "Project Scope Estimator"],
    techStack: ["Next.js", "Framer Motion", "Lenis", "Figma"],
    accentColor: "#0b5cab",
    illustrativeMetrics: [
      { label: "Concept Layout", value: "Editorial" },
      { label: "Mobile Ready", value: "100%" },
      { label: "Lead Capture", value: "Interactive" },
    ],
    previewUrlPath: "/demos?industry=interior-design",
  },
  {
    slug: "medvance-care-network",
    title: "MedVance Care Network",
    industry: "Healthcare Providers",
    category: "Web Platform + Local SEO",
    isConceptDemo: true,
    summary:
      "Concept demonstration for a multi-location specialist healthcare & NDIS-aligned provider in Australia.",
    challenge:
      "Patients and support coordinators struggled with inaccessible PDFs and fragmented clinic location pages.",
    solution:
      "Engineered a high-contrast, WCAG-focused directory with suburb-level SEO landing pages and digital referral intake.",
    deliverables: ["Accessible Web Platform", "Suburb SEO Architecture", "Referral Intake Flow"],
    techStack: ["Next.js", "React Hook Form", "Zod", "Schema.org"],
    accentColor: "#205b96",
    illustrativeMetrics: [
      { label: "Contrast Ratio", value: "AAA Ready" },
      { label: "Referral Form", value: "Validated" },
      { label: "Local Schema", value: "Embedded" },
    ],
    previewUrlPath: "/demos?industry=healthcare",
  },
  {
    slug: "meridian-advisory-group",
    title: "Meridian Corporate Advisory",
    industry: "Corporate Consulting",
    category: "IT Consulting + Web",
    isConceptDemo: true,
    summary:
      "Concept demonstration for a cross-border corporate & UAE market-entry consultancy.",
    challenge:
      "Fragmented brand collateral and manual consultation scheduling slowed down international B2B deal flow.",
    solution:
      "Built a crisp executive web presence with an interactive UAE jurisdiction selector and CRM-ready consultation booking.",
    deliverables: ["Corporate Web Experience", "UAE Setup Explorer", "CRM Lead Routing"],
    techStack: ["Next.js", "TypeScript", "Zoho Integration Boundary"],
    accentColor: "#1d5a9b",
    illustrativeMetrics: [
      { label: "Markets", value: "IN / AE" },
      { label: "Booking Flow", value: "Instant" },
      { label: "Architecture", value: "Headless" },
    ],
    previewUrlPath: "/demos?industry=corporate",
  },
  {
    slug: "crestline-sky-residences",
    title: "Crestline Sky Residences",
    industry: "Real Estate",
    category: "Performance Ads + Microsite",
    isConceptDemo: true,
    summary:
      "Concept demonstration of an investor-focused luxury residential launch microsite for Dubai & Hyderabad.",
    challenge:
      "Generic property portals generate high-volume, low-intent leads without qualifying investment horizon or currency.",
    solution:
      "Created a multi-currency property showcase with interactive unit filtering and qualified investor brochure unlocks.",
    deliverables: ["Launch Microsite", "Multi-Currency Toggle", "Meta & Google Ads Funnel"],
    techStack: ["Next.js", "Three.js", "Tailwind CSS"],
    accentColor: "#38bdf8",
    illustrativeMetrics: [
      { label: "Currencies", value: "AED / INR / AUD" },
      { label: "3D Accent", value: "Interactive" },
      { label: "Lead Quality", value: "Pre-Qualified" },
    ],
    previewUrlPath: "/demos?industry=real-estate",
  },
  {
    slug: "verve-botanicals-commerce",
    title: "Verve Botanicals",
    industry: "E-Commerce",
    category: "Storefront + Meta Ads",
    isConceptDemo: true,
    summary:
      "Concept demonstration of a mobile-first D2C skincare & wellness storefront engineered for fast checkout.",
    challenge:
      "High mobile bounce rates and slow product filtering reduced return on ad spend for paid social campaigns.",
    solution:
      "Designed a sub-second product catalogue with regimen bundles, sticky mobile cart, and Meta CAPI event architecture.",
    deliverables: ["D2C Storefront Concept", "Bundle Builder UI", "Paid Social Creative Kit"],
    techStack: ["Next.js", "Swiper", "Framer Motion"],
    accentColor: "#0b5cab",
    illustrativeMetrics: [
      { label: "Cart Flow", value: "Slide-Over" },
      { label: "Mobile UX", value: "Thumb-First" },
      { label: "Tracking", value: "CAPI Ready" },
    ],
    previewUrlPath: "/demos?industry=ecommerce",
  },
];

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    slug: "dental-implant-funnel-blueprint",
    title: "Re-Architecting High-Intent Patient Acquisition for Multi-Chair Dental Clinics",
    sector: "Dental & Healthcare",
    region: "Australia & India (Concept Blueprint)",
    isConceptDemo: true,
    headlineMetric: "Illustrative Blueprint: 2.3x Qualified Consultations",
    summary:
      "A structured concept case study showing how aligning Google Search intent, treatment-specific landing pages, and fast booking eliminates wasted ad spend.",
    challenge:
      "Sending expensive implant and aligner clicks to a generic clinic homepage forces patients to hunt for pricing, credentials, and booking slots.",
    strategy: [
      "Separate high-margin treatment campaigns (Implants, Clear Aligners) from general check-up keywords.",
      "Build dedicated, fast-loading treatment pages with clear practitioner bios and financing FAQs.",
      "Track phone calls, WhatsApp taps, and form completions as primary conversion signals.",
    ],
    execution: [
      "Rebuilt mobile booking flow into a 2-step date/treatment selector.",
      "Implemented strict negative keyword lists to block low-intent DIY queries.",
      "Added Meta retargeting featuring patient education carousels.",
    ],
    illustrativeOutcomes: [
      { label: "Target Cost Per Lead", value: "-35% (Illustrative)" },
      { label: "Page Load Speed", value: "< 1.3s" },
      { label: "Mobile Conversion", value: "2-Step Flow" },
    ],
    relatedServiceSlugs: ["google-ads", "website-development", "seo"],
  },
  {
    slug: "ndis-accessibility-digital-overhaul",
    title: "WCAG-Focused Digital Transformation for NDIS & Home Care Providers",
    sector: "NDIS & Home Care",
    region: "Australia (Concept Blueprint)",
    isConceptDemo: true,
    headlineMetric: "Illustrative Blueprint: WCAG 2.2 AA + Faster Referrals",
    summary:
      "How accessible web architecture, clear service-area SEO, and virtual admin intake work together for Australian care providers.",
    challenge:
      "Many care provider websites rely on small text, low-contrast buttons, and downloadable PDFs that block screen readers and frustrate Support Coordinators.",
    strategy: [
      "Adopt WCAG 2.2 AA contrast, keyboard navigation, and semantic landmark structure.",
      "Create dedicated suburb and service-category pages for organic local discovery.",
      "Connect digital referral forms directly to virtual admin intake queues.",
    ],
    execution: [
      "Engineered accessible React Hook Form + Zod referral intake with clear inline guidance.",
      "Structured plain-English service breakdowns for participants and families.",
    ],
    illustrativeOutcomes: [
      { label: "Accessibility Target", value: "WCAG 2.2 AA" },
      { label: "Referral Friction", value: "Zero PDFs" },
      { label: "Intake SLA", value: "Virtual Admin Ready" },
    ],
    relatedServiceSlugs: ["website-development", "seo", "virtual-admin"],
  },
  {
    slug: "uae-market-entry-digital-launchpad",
    title: "Turnkey Dubai Venture Setup & Enterprise Digital Launch",
    sector: "Cross-Border Corporate",
    region: "UAE / Dubai (Concept Blueprint)",
    isConceptDemo: true,
    headlineMetric: "Illustrative Blueprint: Unified Setup + Brand Launch",
    summary:
      "Bridging UAE company formation advisory with corporate branding, web infrastructure, and regional lead generation.",
    challenge:
      "Founders expanding into Dubai often face disconnected PRO agents, delayed corporate websites, and missing KYC-ready digital credentials.",
    strategy: [
      "Pair Free Zone or Mainland jurisdiction selection with parallel brand & web production.",
      "Deploy a corporate website, custom domain email, and LinkedIn presence prior to banking meetings.",
    ],
    execution: [
      "Structured milestone tracker covering trade license, visa steps, and digital launchpad.",
      "Configured regional Google Ads & LinkedIn lead generation for immediate market entry.",
    ],
    illustrativeOutcomes: [
      { label: "Launch Readiness", value: "Parallel Track" },
      { label: "Digital KYC", value: "Web + Brand Ready" },
      { label: "Pipeline", value: "CRM Connected" },
    ],
    relatedServiceSlugs: ["uae-company-formation", "branding", "it-consulting"],
  },
  {
    slug: "interior-studio-editorial-pipeline",
    title: "Transforming a Design Studio Portfolio into a Turnkey Lead Engine",
    sector: "Interior Design & Real Estate",
    region: "India & UAE (Concept Blueprint)",
    isConceptDemo: true,
    headlineMetric: "Illustrative Blueprint: Higher-Ticket Project Enquiries",
    summary:
      "Replacing generic image galleries with editorial case stories, interactive budget qualification, and visual Meta Ads.",
    challenge:
      "Unfiltered contact forms attract small-budget enquiries that consume senior architects' consultation hours.",
    strategy: [
      "Showcase spatial storytelling, floorplan transformations, and material palettes.",
      "Embed an interactive project scope & budget estimator before the consultation request.",
    ],
    execution: [
      "Designed an asymmetrical editorial showcase with before/after transformation sliders.",
      "Paired Instagram Reels creative with budget-qualified lead forms.",
    ],
    illustrativeOutcomes: [
      { label: "Lead Qualification", value: "Pre-Scoped" },
      { label: "Visual Craft", value: "Editorial UX" },
      { label: "Attribution", value: "Multi-Touch" },
    ],
    relatedServiceSlugs: ["branding", "website-development", "meta-ads"],
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getCaseStudyBySlug(slug: string): CaseStudyItem | undefined {
  return CASE_STUDIES.find((c) => c.slug === slug);
}
