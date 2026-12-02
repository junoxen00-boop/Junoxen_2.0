import type { ServiceItem } from "@/types";

export const SERVICES: ServiceItem[] = [
  {
    slug: "digital-marketing",
    title: "Digital Marketing",
    shortTitle: "Digital Marketing",
    category: "Marketing",
    tagline: "Full-funnel acquisition, retention, and measurable revenue systems.",
    summary:
      "Integrated multi-channel growth combining search, paid social, conversion rate optimisation, and lifecycle analytics tailored for India, Australia, and the UAE.",
    heroVariant: "digital-marketing",
    bentoSpan: "wide",
    challenges: [
      "Siloed ad agencies and web vendors pulling in opposite directions",
      "Vanity traffic metrics without qualified pipeline or revenue attribution",
      "Rising acquisition costs across Search and Social platforms",
    ],
    solutions: [
      "Unified channel orchestration linking SEO, Google Ads, Meta Ads, and landing pages",
      "Server-side & GA4 conversion tracking aligned to real sales stages",
      "Weekly creative and bid experimentation cycles focused on CAC and ROAS",
    ],
    capabilities: [
      { title: "Omnichannel Strategy", description: "Channel mix modelling across search, social, and email." },
      { title: "Funnel & CRO", description: "Landing page testing and form friction reduction." },
      { title: "Attribution & Analytics", description: "GA4, GTM, and Zoho CRM closed-loop reporting." },
      { title: "Retention Loops", description: "Automated remarketing and lifecycle nurture sequences." },
    ],
    benefits: [
      { metric: "360°", label: "Unified Marketing & Tech Team" },
      { metric: "Weekly", label: "Sprint Optimisation Cadence" },
      { metric: "3 Regions", label: "India, Australia & UAE Playbooks" },
    ],
    tools: ["Google Analytics 4", "Google Tag Manager", "Zoho CRM", "Meta Business Suite", "SEMrush"],
    process: [
      { step: "01", title: "Audit & Baseline", description: "Map current acquisition costs, funnel leaks, and competitor share of voice." },
      { step: "02", title: "Channel Architecture", description: "Build targeted search, social, and landing page systems." },
      { step: "03", title: "Launch & Calibrate", description: "Deploy campaigns with full event tracking and CRM handoff." },
      { step: "04", title: "Scale Winners", description: "Reallocate budget toward highest-converting segments weekly." },
    ],
    packages: [
      {
        name: "Growth Starter",
        tagline: "For emerging brands establishing predictable inbound demand.",
        indicativePriceInr: 45000,
        billingCycle: "/month (indicative)",
        features: ["2 Core Channels (SEO + Paid)", "Monthly Funnel Review", "GA4 Conversion Setup"],
      },
      {
        name: "Scale Engine",
        tagline: "Multi-channel acquisition for ambitious SMBs.",
        indicativePriceInr: 95000,
        billingCycle: "/month (indicative)",
        highlighted: true,
        features: ["SEO + Google Ads + Meta Ads", "Dedicated Landing Pages", "CRM Attribution & Bi-weekly Sprints"],
      },
      {
        name: "Enterprise Growth",
        tagline: "Multi-region demand generation & custom reporting.",
        indicativePriceInr: 185000,
        billingCycle: "/month (indicative)",
        features: ["Full-Stack Growth Squad", "Multi-Market Campaigns (IN/AU/AE)", "Custom Executive Dashboards"],
      },
    ],
    relatedSlugs: ["seo", "google-ads", "meta-ads", "digital-growth-audit"],
    faqs: [
      {
        question: "How quickly can we launch a full-funnel digital marketing engagement?",
        answer: "Discovery, tracking setup, and initial creative/campaign architecture typically go live within 10–14 business days.",
      },
      {
        question: "Do you integrate leads directly into our CRM?",
        answer: "Yes. We configure clean webhooks and attribution parameters for Zoho CRM, HubSpot, and custom sales pipelines.",
      },
    ],
  },
  {
    slug: "seo",
    title: "Search Engine Optimisation",
    shortTitle: "SEO",
    category: "Marketing",
    tagline: "Compounding organic visibility built on technical rigour and authority.",
    summary:
      "Technical SEO, Core Web Vitals engineering, local map-pack dominance, and search-intent content systems designed to capture high-converting demand.",
    heroVariant: "seo",
    bentoSpan: "normal",
    challenges: [
      "Slow, bloated websites losing rankings after core algorithm updates",
      "High-intent service pages buried behind generic blog traffic",
      "Weak local visibility across city and regional searches",
    ],
    solutions: [
      "Deep technical crawl audits, schema markup, and internal link architecture",
      "Commercial-intent landing page clusters built for buyer keywords",
      "Local SEO governance for multi-location clinics, studios, and offices",
    ],
    capabilities: [
      { title: "Technical & Core Web Vitals", description: "Crawl budget, SSR/SSG speed, canonicals, and structured data." },
      { title: "Local & Map-Pack SEO", description: "Google Business Profile optimisation and regional citations." },
      { title: "Content Clusters", description: "Topical authority mapping aligned to buyer stages." },
      { title: "Digital PR & Links", description: "White-hat authority building and brand mentions." },
    ],
    benefits: [
      { metric: "Technical", label: "Schema & Speed First" },
      { metric: "Intent-Led", label: "Commercial Keyword Focus" },
      { metric: "Transparent", label: "Monthly Ranking & Lead Reports" },
    ],
    tools: ["Google Search Console", "Screaming Frog", "Ahrefs", "PageSpeed Insights", "Schema.org"],
    process: [
      { step: "01", title: "Technical Crawl", description: "Resolve indexing, speed, and structural blockers." },
      { step: "02", title: "Keyword Blueprint", description: "Prioritise commercial and local search opportunities." },
      { step: "03", title: "On-Page & Content", description: "Optimise templates, metadata, and authoritative guides." },
      { step: "04", title: "Authority Growth", description: "Build credible citations and track ranking velocity." },
    ],
    packages: [
      {
        name: "Local Authority",
        tagline: "Dominate city and regional map packs.",
        indicativePriceInr: 30000,
        billingCycle: "/month (indicative)",
        features: ["Technical Audit & Fixes", "10 Priority Keywords", "Local Citation & GBP Optimisation"],
      },
      {
        name: "Organic Scale",
        tagline: "National & multi-city competitive SEO.",
        indicativePriceInr: 65000,
        billingCycle: "/month (indicative)",
        highlighted: true,
        features: ["Full Technical Governance", "4 Authority Articles / mo", "Schema + Internal Link Architecture"],
      },
    ],
    relatedSlugs: ["content-marketing", "website-development", "digital-growth-audit"],
    faqs: [
      {
        question: "How long does SEO take to show measurable traction?",
        answer: "Technical fixes and local optimisations often show movement in 4–8 weeks, while competitive organic clusters compound over 3–6 months.",
      },
    ],
  },
  {
    slug: "social-media-marketing",
    title: "Social Media Marketing",
    shortTitle: "Social Media",
    category: "Marketing",
    tagline: "Editorial social storytelling that builds brand equity and trust.",
    summary:
      "Strategic content calendars, short-form video direction, and platform-native design for Instagram, LinkedIn, Facebook, and YouTube.",
    heroVariant: "social",
    bentoSpan: "normal",
    challenges: [
      "Inconsistent posting with generic stock templates that dilute brand trust",
      "Low engagement despite regular publishing",
    ],
    solutions: [
      "Cohesive visual grid systems and brand-specific content pillars",
      "Short-form Reels/Shorts hooks paired with LinkedIn executive thought leadership",
    ],
    capabilities: [
      { title: "Content Calendars", description: "Structured monthly themes tied to business launches." },
      { title: "Short-Form Video", description: "Reels & YouTube Shorts scripting and motion editing." },
      { title: "LinkedIn B2B", description: "Founder positioning and corporate credibility." },
      { title: "Community Ops", description: "Active comment moderation and DM triage workflows." },
    ],
    benefits: [
      { metric: "Cohesive", label: "Custom Branded Visual Systems" },
      { metric: "Multi-Platform", label: "IG, LinkedIn, FB & YouTube" },
      { metric: "Conversion", label: "Aligned to Lead Magnets" },
    ],
    tools: ["Meta Business Suite", "LinkedIn Pages", "Figma", "After Effects", "CapCut Pro"],
    process: [
      { step: "01", title: "Voice & Visual Audit", description: "Define tone, pillars, and visual templates." },
      { step: "02", title: "Production Sprint", description: "Batch-design carousels, graphics, and video edits." },
      { step: "03", title: "Publish & Engage", description: "Schedule at peak audience windows with active replies." },
      { step: "04", title: "Insights Review", description: "Double down on high-save and high-share formats." },
    ],
    packages: [
      {
        name: "Brand Presence",
        tagline: "Consistent, high-craft social presence.",
        indicativePriceInr: 35000,
        billingCycle: "/month (indicative)",
        features: ["12 Custom Posts / mo", "4 Short-Form Reels", "Monthly Analytics Summary"],
      },
      {
        name: "Social Growth",
        tagline: "High-frequency multi-platform storytelling.",
        indicativePriceInr: 65000,
        billingCycle: "/month (indicative)",
        highlighted: true,
        features: ["20 Posts + 8 Reels / mo", "LinkedIn Executive Positioning", "Community & DM Triage"],
      },
    ],
    relatedSlugs: ["meta-ads", "content-marketing", "branding"],
    faqs: [
      {
        question: "Do you handle both design and copywriting?",
        answer: "Yes. Every post, carousel, and video script is written and designed in-house to match your brand guidelines.",
      },
    ],
  },
  {
    slug: "google-ads",
    title: "Google Ads",
    shortTitle: "Google Ads",
    category: "Marketing",
    tagline: "Capture high-intent buyers the exact moment they search.",
    summary:
      "Precision Search, Performance Max, Shopping, and YouTube campaigns engineered with negative-keyword hygiene and conversion-matched landing pages.",
    heroVariant: "google-ads",
    bentoSpan: "normal",
    challenges: [
      "Wasted ad spend on broad-match junk queries and out-of-area clicks",
      "Sending paid traffic to slow, generic homepages",
    ],
    solutions: [
      "Tightly themed SKAG/STAG ad groups with continuous search-term pruning",
      "Dedicated high-speed landing pages with phone, WhatsApp, and form tracking",
    ],
    capabilities: [
      { title: "Search Campaigns", description: "High-intent commercial and local service capture." },
      { title: "Performance Max & Shopping", description: "Feed-optimised e-commerce scale." },
      { title: "Conversion Tracking", description: "Enhanced conversions & offline CRM import." },
      { title: "Landing Page Alignment", description: "Message-matched headlines for higher Quality Score." },
    ],
    benefits: [
      { metric: "High Intent", label: "Bottom-of-Funnel Capture" },
      { metric: "Clean Data", label: "Server-Side Conversion Signals" },
      { metric: "Zero Waste", label: "Strict Negative Keyword Lists" },
    ],
    tools: ["Google Ads", "Google Tag Manager", "Looker Studio", "Google Merchant Center"],
    process: [
      { step: "01", title: "Account & Intent Audit", description: "Identify wasted spend and high-margin keyword gaps." },
      { step: "02", title: "Structure & Tracking", description: "Build granular ad groups and verify conversion tags." },
      { step: "03", title: "Bid & Copy Testing", description: "Test responsive search ads and bidding strategies." },
      { step: "04", title: "ROAS Optimisation", description: "Scale profitable campaigns with CRM feedback." },
    ],
    packages: [
      {
        name: "Search Focus",
        tagline: "Targeted lead generation via Google Search.",
        indicativePriceInr: 28000,
        billingCycle: "/month mgmt (indicative)",
        features: ["Search & Call Campaigns", "GTM Conversion Setup", "Bi-weekly Search Term Pruning"],
      },
      {
        name: "Performance Scale",
        tagline: "Search + PMax + Landing Page CRO.",
        indicativePriceInr: 55000,
        billingCycle: "/month mgmt (indicative)",
        highlighted: true,
        features: ["Search, PMax & Remarketing", "1 Custom Landing Page", "CRM Offline Conversion Sync"],
      },
    ],
    relatedSlugs: ["meta-ads", "seo", "website-development"],
    faqs: [
      {
        question: "Is ad spend included in the management fee?",
        answer: "Ad spend is billed directly by Google to your account for complete financial transparency; our fee covers strategy, management, and optimisation.",
      },
    ],
  },
  {
    slug: "meta-ads",
    title: "Meta Ads",
    shortTitle: "Meta Ads",
    category: "Marketing",
    tagline: "Scroll-stopping creative meets algorithmic conversion scaling.",
    summary:
      "Full-funnel Facebook and Instagram advertising powered by rapid creative testing, Conversions API (CAPI) tracking, and dynamic retargeting.",
    heroVariant: "meta-ads",
    bentoSpan: "normal",
    challenges: [
      "Creative fatigue causing CPAs to spike every few weeks",
      "Signal loss from browser tracking restrictions",
    ],
    solutions: [
      "Modular static, carousel, and UGC-style video ad variations",
      "Meta Conversions API (CAPI) + instant form / landing page qualification",
    ],
    capabilities: [
      { title: "Creative Testing", description: "Hook, angle, and format sprints to beat fatigue." },
      { title: "CAPI & Pixel Hygiene", description: "Accurate attribution across web and lead forms." },
      { title: "Dynamic Retargeting", description: "Sequential messaging for warm prospects." },
      { title: "Lead Qualification", description: "Conditional lead forms and WhatsApp click-to-chat." },
    ],
    benefits: [
      { metric: "Creative-First", label: "Built for Thumb-Stop Rate" },
      { metric: "CAPI Ready", label: "Resilient Event Tracking" },
      { metric: "Full Funnel", label: "Prospecting + Retargeting" },
    ],
    tools: ["Meta Ads Manager", "Conversions API", "Motion Analytics", "Figma"],
    process: [
      { step: "01", title: "Audience & Angle Map", description: "Define buyer pain points and core creative hooks." },
      { step: "02", title: "Creative Production", description: "Produce static, carousel, and short-form video ads." },
      { step: "03", title: "Structured Testing", description: "Isolate winning hooks and scale winning ad sets." },
      { step: "04", title: "Iterate & Refresh", description: "Rotate fresh variations before fatigue sets in." },
    ],
    packages: [
      {
        name: "Paid Social Launch",
        tagline: "Structured prospecting & retargeting.",
        indicativePriceInr: 30000,
        billingCycle: "/month mgmt (indicative)",
        features: ["6 Ad Creatives / mo", "Pixel & CAPI Verification", "Weekly Performance Check-ins"],
      },
      {
        name: "Creative Velocity",
        tagline: "High-volume testing for aggressive scale.",
        indicativePriceInr: 60000,
        billingCycle: "/month mgmt (indicative)",
        highlighted: true,
        features: ["15+ Ad Variations / mo", "Video & Carousel Production", "Dedicated Funnel Optimisation"],
      },
    ],
    relatedSlugs: ["google-ads", "social-media-marketing", "branding"],
    faqs: [
      {
        question: "Do you design the ad creatives as well?",
        answer: "Yes. Creative is the #1 lever on Meta—our designers and copywriters produce all static, carousel, and motion ad assets.",
      },
    ],
  },
  {
    slug: "website-development",
    title: "Website Development",
    shortTitle: "Web Development",
    category: "Engineering",
    tagline: "Sub-second, conversion-engineered websites built to win markets.",
    summary:
      "Custom Next.js web applications, Headless WordPress builds, and enterprise UI systems engineered for Core Web Vitals, accessibility, and SEO.",
    heroVariant: "web-dev",
    bentoSpan: "wide",
    challenges: [
      "Slow, template-heavy WordPress sites hurting conversion and SEO",
      "Rigid page builders that break on mobile and resist custom UX",
    ],
    solutions: [
      "Modern Next.js / React architecture or ultra-clean Headless WordPress",
      "Bespoke responsive UI, fluid typography, and WCAG AA accessibility",
    ],
    capabilities: [
      { title: "Next.js & React", description: "Edge-cached, App Router websites with instant navigation." },
      { title: "Custom WordPress", description: "Clean, bloat-free themes and headless CMS setups." },
      { title: "E-Commerce", description: "High-converting storefronts with seamless checkout." },
      { title: "Performance & A11y", description: "90+ Lighthouse targets and WCAG 2.2 AA standards." },
    ],
    benefits: [
      { metric: "< 1.5s", label: "Target LCP Performance" },
      { metric: "WCAG AA", label: "Accessible by Design" },
      { metric: "CMS Ready", label: "Easy Content Governance" },
    ],
    tools: ["Next.js", "TypeScript", "Tailwind CSS", "WordPress", "GSAP", "Vercel"],
    process: [
      { step: "01", title: "Architecture & UX", description: "Sitemap, wireframes, and conversion user flows." },
      { step: "02", title: "Design System", description: "Typography, tokens, and interactive prototypes." },
      { step: "03", title: "Full-Stack Build", description: "Clean TypeScript code, CMS schemas, and motion." },
      { step: "04", title: "QA & Launch", description: "Cross-device testing, SEO redirects, and analytics." },
    ],
    packages: [
      {
        name: "Business Launchpad",
        tagline: "High-craft 5–8 page corporate website.",
        indicativePriceInr: 75000,
        billingCycle: "one-time (indicative)",
        features: ["Custom Responsive Design", "Technical SEO Foundation", "Contact & CRM Form Integration"],
      },
      {
        name: "Custom Growth Platform",
        tagline: "Bespoke Next.js / Headless CMS experience.",
        indicativePriceInr: 180000,
        billingCycle: "one-time (indicative)",
        highlighted: true,
        features: ["Bespoke Motion & Interactive Tools", "CMS + Blog Architecture", "Performance & Accessibility QA"],
      },
    ],
    relatedSlugs: ["app-development", "seo", "branding", "digital-growth-audit"],
    faqs: [
      {
        question: "Can you build on WordPress as well as Next.js?",
        answer: "Yes. We build both clean, custom WordPress sites and modern Next.js applications (including Headless WordPress setups).",
      },
    ],
  },
  {
    slug: "app-development",
    title: "Mobile App Development",
    shortTitle: "App Development",
    category: "Engineering",
    tagline: "Native-feel iOS, Android, and Flutter products built for scale.",
    summary:
      "End-to-end mobile product engineering from UX prototyping and API architecture to App Store & Google Play deployment.",
    heroVariant: "app-dev",
    bentoSpan: "normal",
    challenges: [
      "Maintaining separate iOS and Android codebases blowing out budgets",
      "Sluggish hybrid apps with poor offline handling and UX",
    ],
    solutions: [
      "Cross-platform Flutter & React Native engineering with 60fps UI",
      "Resilient REST/GraphQL backends, push notifications, and analytics",
    ],
    capabilities: [
      { title: "Flutter & React Native", description: "Single codebase for iOS and Android without compromise." },
      { title: "Product UX/UI", description: "Thumb-zone ergonomics and micro-interaction design." },
      { title: "Backend & APIs", description: "Secure auth, real-time sync, and cloud scalability." },
      { title: "Store Deployment", description: "App Store & Play Store compliance and release ops." },
    ],
    benefits: [
      { metric: "iOS + Android", label: "Unified Codebase Efficiency" },
      { metric: "60 fps", label: "Fluid Gesture & Motion UX" },
      { metric: "Secure", label: "Token Auth & Encrypted Storage" },
    ],
    tools: ["Flutter", "React Native", "TypeScript", "Node.js", "Firebase", "PostgreSQL"],
    process: [
      { step: "01", title: "Product Discovery", description: "User stories, technical specs, and MVP scoping." },
      { step: "02", title: "Interactive Prototype", description: "Clickable mobile flows tested before coding." },
      { step: "03", title: "Agile Sprints", description: "Two-week testable builds on TestFlight / Firebase." },
      { step: "04", title: "Release & Telemetry", description: "Store submission, crashlytics, and iteration." },
    ],
    packages: [
      {
        name: "MVP Sprint",
        tagline: "Validate your mobile product in market fast.",
        indicativePriceInr: 250000,
        billingCycle: "project (indicative)",
        features: ["Core User Flows (iOS & Android)", "Auth + API Integration", "Store Submission Support"],
      },
      {
        name: "Full Product Build",
        tagline: "Production-grade mobile ecosystem & admin portal.",
        indicativePriceInr: 550000,
        billingCycle: "project (indicative)",
        highlighted: true,
        features: ["Custom UI/UX + Motion", "Web Admin Dashboard", "Push, Payments & Analytics"],
      },
    ],
    relatedSlugs: ["website-development", "it-consulting", "branding"],
    faqs: [
      {
        question: "Do you build the backend APIs and admin dashboard too?",
        answer: "Yes. We deliver the complete stack—mobile app, cloud APIs, database, and web admin console.",
      },
    ],
  },
  {
    slug: "content-marketing",
    title: "Content Marketing",
    shortTitle: "Content Marketing",
    category: "Creative",
    tagline: "Editorial authority that educates buyers and compounds organic reach.",
    summary:
      "Research-backed long-form articles, conversion copywriting, case studies, and lead magnets aligned to search intent and B2B/B2C sales cycles.",
    heroVariant: "content",
    bentoSpan: "normal",
    challenges: [
      "Generic AI-sounding blog posts that fail to rank or persuade real buyers",
      "Disconnected website copy that doesn't answer customer objections",
    ],
    solutions: [
      "Subject-matter-researched editorial articles and pillar guides",
      "High-clarity landing page copywriting built around buyer psychology",
    ],
    capabilities: [
      { title: "SEO Editorial", description: "Pillar guides and comparison articles built to rank." },
      { title: "Conversion Copy", description: "Headlines, value propositions, and microcopy." },
      { title: "Case Studies", description: "Structured proof assets for sales enablement." },
      { title: "Email & Nurture", description: "Lifecycle sequences that turn leads into calls." },
    ],
    benefits: [
      { metric: "Human-Edited", label: "Zero Generic Filler" },
      { metric: "Search-Aligned", label: "Built for Topic Authority" },
      { metric: "Sales-Ready", label: "Supports Every Funnel Stage" },
    ],
    tools: ["SurferSEO", "Ahrefs", "Notion", "Google Docs", "Grammarly Business"],
    process: [
      { step: "01", title: "Messaging Audit", description: "Align positioning, ICP pain points, and tone." },
      { step: "02", title: "Topic Roadmap", description: "Map search-demand clusters and sales objections." },
      { step: "03", title: "Draft & Review", description: "Structured writing with editorial QA." },
      { step: "04", title: "Distribute & Repurpose", description: "Adapt articles into social carousels and emails." },
    ],
    packages: [
      {
        name: "Editorial Core",
        tagline: "Consistent authority publishing.",
        indicativePriceInr: 25000,
        billingCycle: "/month (indicative)",
        features: ["4 Long-Form SEO Articles", "Topic & Keyword Briefs", "On-Page Formatting"],
      },
      {
        name: "Full Content Engine",
        tagline: "Blog, landing copy, and social repurposing.",
        indicativePriceInr: 55000,
        billingCycle: "/month (indicative)",
        highlighted: true,
        features: ["8 Articles + 1 Case Study", "Landing Page Copy Refreshes", "LinkedIn & Email Adaptation"],
      },
    ],
    relatedSlugs: ["seo", "social-media-marketing", "branding"],
    faqs: [
      {
        question: "How do you ensure content sounds authentic to our industry?",
        answer: "We run structured SME interviews with your team and build a brand voice playbook before publishing.",
      },
    ],
  },
  {
    slug: "branding",
    title: "Branding & Creative Services",
    shortTitle: "Branding",
    category: "Creative",
    tagline: "Distinctive visual identities that command immediate credibility.",
    summary:
      "Brand strategy, logo systems, typography, colour architecture, and comprehensive brand guidelines crafted for ambitious companies.",
    heroVariant: "branding",
    bentoSpan: "normal",
    challenges: [
      "Outdated visual identity undermining premium pricing",
      "Inconsistent decks, social posts, and web pages",
    ],
    solutions: [
      "Cohesive identity systems with scalable logo marks and colour tokens",
      "Ready-to-use brand books, pitch decks, and social templates",
    ],
    capabilities: [
      { title: "Brand Strategy", description: "Positioning, messaging pillars, and verbal identity." },
      { title: "Logo & Visual System", description: "Primary/secondary marks, grid rules, and iconography." },
      { title: "Typography & Colour", description: "Accessible digital-first type and palette systems." },
      { title: "Collateral & Decks", description: "Investor decks, stationery, and digital templates." },
    ],
    benefits: [
      { metric: "Memorable", label: "Original Identity Craft" },
      { metric: "Digital-First", label: "Built for Web, App & Print" },
      { metric: "Documented", label: "Complete Brand Guidelines" },
    ],
    tools: ["Figma", "Adobe Illustrator", "Photoshop", "After Effects"],
    process: [
      { step: "01", title: "Brand Discovery", description: "Audit competitors, audience perception, and positioning." },
      { step: "02", title: "Creative Directions", description: "Explore 2–3 distinct moodboards and territories." },
      { step: "03", title: "Identity Craft", description: "Refine chosen mark, typography, and colour system." },
      { step: "04", title: "Brand Book Handover", description: "Deliver vector assets, Figma library, and usage guide." },
    ],
    packages: [
      {
        name: "Identity Essentials",
        tagline: "Logo, palette, and typography foundation.",
        indicativePriceInr: 45000,
        billingCycle: "project (indicative)",
        features: ["Logo Suite & Vector Files", "Colour & Font System", "Mini Brand Guidelines"],
      },
      {
        name: "Complete Brand System",
        tagline: "Full positioning, identity, and collateral.",
        indicativePriceInr: 110000,
        billingCycle: "project (indicative)",
        highlighted: true,
        features: ["Strategy + Verbal Identity", "Full Visual System & Iconography", "Pitch Deck + Social Kit"],
      },
    ],
    relatedSlugs: ["website-development", "social-media-marketing", "content-marketing"],
    faqs: [
      {
        question: "Do we receive full source files?",
        answer: "Yes—SVG, EPS, PDF, PNG, and organised Figma component libraries are handed over on completion.",
      },
    ],
  },
  {
    slug: "digital-growth-audit",
    title: "Digital Growth Audit",
    shortTitle: "Growth Audit",
    category: "Marketing",
    tagline: "Pinpoint every UX, SEO, speed, and funnel leak before scaling spend.",
    summary:
      "A comprehensive diagnostic of your website, technical SEO, ad accounts, analytics tracking, and conversion journey with a prioritised 90-day roadmap.",
    heroVariant: "growth-audit",
    bentoSpan: "normal",
    challenges: [
      "Spending more on ads without knowing why conversion rates are flat",
      "Conflicting analytics numbers across GA4, Meta, and CRM",
    ],
    solutions: [
      "50-point technical, UX, SEO, and ad-account inspection",
      "Actionable 90-day priority matrix ranked by revenue impact vs. effort",
    ],
    capabilities: [
      { title: "Technical & Speed Audit", description: "Core Web Vitals, mobile rendering, and crawl health." },
      { title: "UX & Funnel Teardown", description: "Friction analysis across key landing and checkout pages." },
      { title: "Ad Account Review", description: "Wasted spend, bidding, and creative fatigue diagnostics." },
      { title: "Tracking Verification", description: "GA4, GTM, Pixel, and CRM attribution check." },
    ],
    benefits: [
      { metric: "50-Point", label: "Structured Diagnostic" },
      { metric: "7 Days", label: "Fast Turnaround" },
      { metric: "90-Day", label: "Prioritised Action Plan" },
    ],
    tools: ["GA4", "GTM", "Screaming Frog", "Lighthouse", "Hotjar / Clarity"],
    process: [
      { step: "01", title: "Access & Data Pull", description: "Review analytics, search console, and ad accounts." },
      { step: "02", title: "Deep Teardown", description: "Test mobile UX, speed, and conversion paths." },
      { step: "03", title: "Roadmap Synthesis", description: "Score fixes by impact and implementation effort." },
      { step: "04", title: "Executive Walkthrough", description: "Live 60-minute presentation with your leadership." },
    ],
    packages: [
      {
        name: "Rapid Diagnostic",
        tagline: "Focused website, SEO & tracking audit.",
        indicativePriceInr: 20000,
        billingCycle: "one-time (indicative)",
        features: ["Technical SEO & Speed Report", "Landing Page UX Teardown", "30-Min Walkthrough Call"],
      },
      {
        name: "360° Growth Blueprint",
        tagline: "Full web, SEO, Paid Ads & CRM audit.",
        indicativePriceInr: 45000,
        billingCycle: "one-time (indicative)",
        highlighted: true,
        features: ["Full 50-Point Audit", "Google & Meta Ads Teardown", "90-Day Roadmap + 60-Min Session"],
      },
    ],
    relatedSlugs: ["digital-marketing", "seo", "website-development"],
    faqs: [
      {
        question: "Can the audit fee be credited toward an ongoing retainer?",
        answer: "Yes—when you engage Junoxen for implementation within 30 days, we credit the audit fee toward your first milestone.",
      },
    ],
  },
  {
    slug: "it-consulting",
    title: "IT Consulting",
    shortTitle: "IT Consulting",
    category: "Operations & Global",
    tagline: "Pragmatic cloud, CRM, and workflow architecture for modern teams.",
    summary:
      "Technology advisory, CRM implementation (Zoho, HubSpot), cloud migration, and business process automation tailored to growing organisations.",
    heroVariant: "it-consulting",
    bentoSpan: "normal",
    challenges: [
      "Disconnected spreadsheets, email threads, and legacy tools slowing teams down",
      "Overpaying for overlapping SaaS subscriptions without clear ownership",
    ],
    solutions: [
      "Streamlined CRM, ERP, and automation pipelines connecting sales and ops",
      "Security-conscious cloud infrastructure and vendor consolidation",
    ],
    capabilities: [
      { title: "CRM Architecture", description: "Zoho CRM, HubSpot, and automated lead routing." },
      { title: "Workflow Automation", description: "API integrations eliminating manual data entry." },
      { title: "Cloud & Security", description: "AWS/GCP/Azure setup, backups, and access hygiene." },
      { title: "Tech Due Diligence", description: "Stack audits and build-vs-buy advisory." },
    ],
    benefits: [
      { metric: "Connected", label: "Unified Sales & Ops Data" },
      { metric: "Automated", label: "Fewer Manual Handoffs" },
      { metric: "Scalable", label: "Built for Multi-Team Growth" },
    ],
    tools: ["Zoho One", "AWS", "Cloudflare", "Make / n8n", "Google Workspace"],
    process: [
      { step: "01", title: "Systems Mapping", description: "Document current tools, bottlenecks, and data flows." },
      { step: "02", title: "Target Architecture", description: "Design a lean, integrated stack." },
      { step: "03", title: "Implementation", description: "Configure CRM, automations, and permissions." },
      { step: "04", title: "Team Enablement", description: "Training, SOPs, and ongoing advisory." },
    ],
    packages: [
      {
        name: "CRM & Automation Sprint",
        tagline: "Clean up leads, pipelines, and follow-ups.",
        indicativePriceInr: 55000,
        billingCycle: "project (indicative)",
        features: ["CRM Pipeline Setup", "Website & Ad Lead Sync", "Automated Notification Flows"],
      },
      {
        name: "Fractional IT Advisory",
        tagline: "Ongoing architecture & systems governance.",
        indicativePriceInr: 85000,
        billingCycle: "/month (indicative)",
        highlighted: true,
        features: ["Dedicated Solutions Architect", "Cloud & Security Oversight", "Quarterly Stack Optimisation"],
      },
    ],
    relatedSlugs: ["website-development", "virtual-admin", "uae-company-formation"],
    faqs: [
      {
        question: "Which CRMs do you specialise in?",
        answer: "We frequently implement Zoho CRM / Zoho One and HubSpot, plus custom webhook integrations with Next.js and WordPress.",
      },
    ],
  },
  {
    slug: "virtual-admin",
    title: "Virtual Admin",
    shortTitle: "Virtual Admin",
    category: "Operations & Global",
    tagline: "Reliable remote operational support so founders focus on growth.",
    summary:
      "Dedicated virtual administration, inbox and calendar triage, CRM hygiene, client onboarding, and back-office coordination across timezones.",
    heroVariant: "virtual-admin",
    bentoSpan: "normal",
    challenges: [
      "Founders and clinicians losing hours daily to scheduling and admin follow-ups",
      "Slow enquiry response times costing warm leads",
    ],
    solutions: [
      "Trained remote coordinators aligned to IST, AEST, or GST working hours",
      "SOP-driven CRM updates, invoicing support, and client onboarding",
    ],
    capabilities: [
      { title: "Inbox & Scheduling", description: "Calendar management and prompt client replies." },
      { title: "CRM & Data Hygiene", description: "Lead tagging, follow-up reminders, and reporting." },
      { title: "Client Onboarding", description: "Welcome packs, intake forms, and document chasing." },
      { title: "Healthcare / NDIS Admin", description: "Referral intake and appointment coordination." },
    ],
    benefits: [
      { metric: "Timezone", label: "Aligned to IN, AU & UAE" },
      { metric: "SOP-Driven", label: "Documented Workflows" },
      { metric: "Cost-Smart", label: "Flexible Monthly Capacity" },
    ],
    tools: ["Zoho", "Google Workspace", "Microsoft 365", "Slack", "Cliniko / Halaxy"],
    process: [
      { step: "01", title: "Task Audit", description: "Identify repetitive daily admin tasks to delegate." },
      { step: "02", title: "SOP Creation", description: "Document clear checklists and escalation rules." },
      { step: "03", title: "Coordinator Match", description: "Assign a trained virtual admin specialist." },
      { step: "04", title: "Weekly Review", description: "Track SLAs, response times, and capacity." },
    ],
    packages: [
      {
        name: "Part-Time Support",
        tagline: "20 hours/week dedicated operational support.",
        indicativePriceInr: 32000,
        billingCycle: "/month (indicative)",
        features: ["Inbox & Calendar Triage", "CRM Data Entry", "Weekly Activity Summary"],
      },
      {
        name: "Full-Time Coordinator",
        tagline: "40 hours/week embedded remote admin.",
        indicativePriceInr: 58000,
        billingCycle: "/month (indicative)",
        highlighted: true,
        features: ["Timezone-Aligned Coverage", "Client Onboarding & Billing Ops", "Backup Continuity Support"],
      },
    ],
    relatedSlugs: ["it-consulting", "uae-company-formation", "digital-marketing"],
    faqs: [
      {
        question: "Can virtual admin teams work during Australian or UAE business hours?",
        answer: "Yes. We schedule dedicated coordinators aligned to AEST/AEDT (Australia) and GST (UAE) business hours.",
      },
    ],
  },
  {
    slug: "uae-company-formation",
    title: "UAE Company Formation",
    shortTitle: "UAE Formation",
    category: "Operations & Global",
    tagline: "Structured guidance for launching and scaling your business in Dubai & the UAE.",
    summary:
      "End-to-end advisory for Mainland, Free Zone, and Offshore company setup in the UAE—paired with digital brand launch, website, and banking readiness.",
    heroVariant: "uae-formation",
    bentoSpan: "wide",
    challenges: [
      "Navigating Mainland vs. Free Zone jurisdictions, licensing activities, and visa quotas",
      "Launching a UAE entity without a credible digital presence for bank & client KYC",
    ],
    solutions: [
      "Clear jurisdiction comparison (Mainland, IFZA, DMCC, Meydan, RAKEZ, etc.)",
      "Coordinated setup guidance + corporate website, domain, and brand launch pack",
    ],
    capabilities: [
      { title: "Jurisdiction Advisory", description: "Mainland, Free Zone, and Offshore structure mapping." },
      { title: "Licensing & Visas", description: "Activity selection, trade name, and residency visa steps." },
      { title: "Corporate Tax & Compliance", description: "Foundational awareness and documentation prep." },
      { title: "Launchpad Digital Kit", description: "Corporate website, email, and brand assets for KYC." },
    ],
    benefits: [
      { metric: "Turnkey", label: "Setup Advisory + Digital Launch" },
      { metric: "Transparent", label: "Clear Step-by-Step Milestones" },
      { metric: "Cross-Border", label: "Ideal for Indian & Global Founders" },
    ],
    tools: ["Jurisdiction Matrix", "KYC Readiness Checklist", "Corporate Web Launchpad"],
    process: [
      { step: "01", title: "Activity & Zone Fit", description: "Select optimal Mainland or Free Zone jurisdiction." },
      { step: "02", title: "Name & Documentation", description: "Prepare KYC, passport, and application paperwork." },
      { step: "03", title: "License & Visa", description: "Coordinate trade license issuance and residency steps." },
      { step: "04", title: "Bank & Digital Launch", description: "Launch corporate web presence and banking readiness." },
    ],
    packages: [
      {
        name: "Formation Advisory",
        tagline: "Structured jurisdiction & documentation guidance.",
        indicativePriceInr: 65000,
        billingCycle: "advisory fee (excl. govt fees)",
        features: ["Zone & Activity Comparison", "Document & KYC Checklist", "Setup Coordination"],
      },
      {
        name: "UAE Venture Launchpad",
        tagline: "Formation advisory + corporate brand & website.",
        indicativePriceInr: 145000,
        billingCycle: "bundle (excl. govt fees)",
        highlighted: true,
        features: ["Full Formation Guidance", "Corporate Website + Domain/Email", "UAE Market Digital Launch Plan"],
      },
    ],
    relatedSlugs: ["it-consulting", "branding", "website-development"],
    faqs: [
      {
        question: "Are government licensing fees included in the advisory package?",
        answer: "Government authority and visa fees vary by Free Zone or Mainland jurisdiction and are itemised separately at actuals.",
      },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
