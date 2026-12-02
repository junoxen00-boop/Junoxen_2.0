import type {
  BlogArticle,
  CareerRole,
  FaqItem,
  TechCategory,
  TestimonialItem,
} from "@/types";

export const TECH_ECOSYSTEM: TechCategory[] = [
  {
    category: "Web & Frontend Engineering",
    items: [
      { name: "Next.js", role: "App Router & Edge SSR" },
      { name: "React", role: "Interactive UI Systems" },
      { name: "TypeScript", role: "Strict Type Safety" },
      { name: "Tailwind CSS", role: "Design Token Styling" },
      { name: "WordPress", role: "Custom & Headless CMS" },
    ],
  },
  {
    category: "Mobile & Product",
    items: [
      { name: "Flutter", role: "Cross-Platform Mobile" },
      { name: "React Native", role: "Native-Feel Apps" },
      { name: "Node.js", role: "Scalable APIs" },
      { name: "PostgreSQL", role: "Relational Data" },
    ],
  },
  {
    category: "Digital Marketing & Ads",
    items: [
      { name: "Google Ads", role: "Search & PMax" },
      { name: "Meta Ads", role: "Paid Social & CAPI" },
      { name: "SEMrush", role: "Competitive Intelligence" },
      { name: "Ahrefs", role: "Authority & Backlinks" },
    ],
  },
  {
    category: "Analytics, CRM & Cloud",
    items: [
      { name: "Google Analytics 4", role: "Event Attribution" },
      { name: "Google Tag Manager", role: "Tag Governance" },
      { name: "Zoho CRM", role: "Pipeline & Automation" },
      { name: "AWS & Cloudflare", role: "Edge & Cloud Hosting" },
    ],
  },
];

export const MARQUEE_TECH_NAMES = [
  "Next.js",
  "React",
  "TypeScript",
  "WordPress",
  "Flutter",
  "Google Ads",
  "Meta Ads",
  "GA4",
  "Google Tag Manager",
  "Zoho CRM",
  "Tailwind CSS",
  "GSAP",
  "Three.js",
  "AWS",
  "Cloudflare",
  "Figma",
];

export const ILLUSTRATIVE_CLIENT_SECTORS = [
  "Healthcare & Clinics",
  "Dental Practices",
  "NDIS & Home Care",
  "Interior Architecture",
  "Real Estate Ventures",
  "D2C E-Commerce",
  "B2B Consulting",
  "UAE Free Zone Startups",
];

export const WHY_CHOOSE_JUNOXEN = [
  {
    number: "01",
    title: "Strategy Before Execution",
    description:
      "Every pixel, campaign, and line of code maps back to unit economics, buyer intent, and measurable business outcomes.",
  },
  {
    number: "02",
    title: "Full-Stack Technical Depth",
    description:
      "Unlike pure marketing shops, our engineers build sub-second Next.js platforms, mobile apps, and clean CRM integrations in-house.",
  },
  {
    number: "03",
    title: "Editorial Creative Craft",
    description:
      "We pair performance rigour with bespoke brand identity, motion design, and storytelling that separates you from generic competitors.",
  },
  {
    number: "04",
    title: "Cross-Border Delivery",
    description:
      "Engineered from Hyderabad with timezone-aligned execution for clients across India, Australia, and the UAE.",
  },
  {
    number: "05",
    title: "Radical Transparency",
    description:
      "Direct ad-account ownership, honest attribution, clear milestone scopes, and zero vanity-metric smoke screens.",
  },
  {
    number: "06",
    title: "Built to Scale Operations",
    description:
      "From virtual admin support to UAE company formation advisory, we support the operational backbone behind your growth.",
  },
];

export const GROWTH_FRAMEWORK_STAGES = [
  {
    step: "01",
    title: "Discover",
    subtitle: "Audit, Market Intelligence & Funnel Diagnosis",
    description:
      "We dissect your current website performance, search visibility, ad-account efficiency, and competitor positioning across your target region.",
    deliverables: ["50-Point Digital Audit", "ICP & Search Intent Map", "Tracking & CRM Baseline"],
  },
  {
    step: "02",
    title: "Strategise",
    subtitle: "Architecture, Positioning & Channel Blueprint",
    description:
      "We design a unified roadmap—aligning brand messaging, web UX, SEO clusters, paid media budgets, and operational workflows.",
    deliverables: ["90-Day Growth Roadmap", "UX & Information Architecture", "Channel & Budget Model"],
  },
  {
    step: "03",
    title: "Build",
    subtitle: "Engineering, Creative Systems & Campaign Launch",
    description:
      "Our developers, designers, and media buyers ship fast websites, mobile apps, conversion creative, and clean CRM pipelines.",
    deliverables: ["Production Web / App Build", "Conversion Ad Creatives", "GA4 + Zoho CRM Integration"],
  },
  {
    step: "04",
    title: "Grow",
    subtitle: "Continuous Experimentation & Multi-Market Scale",
    description:
      "Through weekly optimisation sprints, CRO testing, and authority SEO, we compound your return on investment over time.",
    deliverables: ["Weekly Bid & Creative Sprints", "CRO & A/B Experiments", "Executive Growth Reporting"],
  },
];

export const ILLUSTRATIVE_TESTIMONIALS: TestimonialItem[] = [
  {
    id: "t-1",
    quote:
      "Having one team handle our Next.js website, local SEO, and Google Ads meant our booking funnel finally worked as a single system instead of three disconnected vendors.",
    roleLabel: "Illustrative Sample — Practice Director, Dental Clinic",
    sector: "Dental & Healthcare",
    region: "Australia",
    isIllustrative: true,
  },
  {
    id: "t-2",
    quote:
      "Their structured approach to UAE company formation paired with our corporate website and LinkedIn launch saved us weeks of fragmented coordination.",
    roleLabel: "Illustrative Sample — Founder, Cross-Border Consultancy",
    sector: "Corporate & UAE Expansion",
    region: "UAE / Dubai",
    isIllustrative: true,
  },
  {
    id: "t-3",
    quote:
      "From our brand identity overhaul to interactive project estimation on our website, the quality of inbound interior design enquiries transformed noticeably.",
    roleLabel: "Illustrative Sample — Principal Architect, Interior Studio",
    sector: "Interior Design",
    region: "India",
    isIllustrative: true,
  },
  {
    id: "t-4",
    quote:
      "Their virtual admin and CRM hygiene support gave our care coordinators back hours every day while keeping participant referrals organised.",
    roleLabel: "Illustrative Sample — Operations Lead, NDIS Provider",
    sector: "NDIS & Home Care",
    region: "Australia",
    isIllustrative: true,
  },
];

export const GLOBAL_FAQS: FaqItem[] = [
  {
    category: "General",
    question: "What makes Junoxen different from a traditional digital marketing agency?",
    answer:
      "Junoxen combines full-stack engineering (Next.js, WordPress, mobile apps), performance marketing (SEO, Google Ads, Meta Ads), and business operations support (IT consulting, virtual admin, UAE company formation) under one coordinated team.",
  },
  {
    category: "Regions",
    question: "Which regions does Junoxen serve?",
    answer:
      "Our primary technical and delivery hub is in Hyderabad, India, and we actively serve clients across India, Australia, and the UAE with timezone-aligned communication and market-specific playbooks.",
  },
  {
    category: "Web & App",
    question: "Do you build custom websites or only use pre-made templates?",
    answer:
      "We engineer custom, responsive websites using Next.js, TypeScript, and clean Headless or custom WordPress architectures—designed for fast load times, accessibility, and conversion rather than bloated off-the-shelf themes.",
  },
  {
    category: "SEO & Ads",
    question: "Will we retain full ownership of our Google Ads, Meta Ads, and Analytics accounts?",
    answer:
      "Yes, always. All ad accounts, pixels, domains, and analytics properties remain 100% owned by your business.",
  },
  {
    category: "Timelines",
    question: "What are typical project timelines?",
    answer:
      "A Digital Growth Audit takes ~7 business days, performance marketing campaigns launch in 10–14 days, custom corporate websites take 4–6 weeks, and mobile app MVPs typically ship in 6–10 weeks depending on scope.",
  },
  {
    category: "Pricing",
    question: "How is pricing structured?",
    answer:
      "Web, app, branding, and audit engagements are scoped as fixed-milestone projects, while SEO, paid media, and virtual admin run on transparent monthly retainers. Use our interactive Project Estimator for an indicative range.",
  },
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: "core-web-vitals-and-conversion-rate-2026",
    title: "Why Sub-Second Page Speed Is Still Your Highest-ROI Paid Ads Lever",
    category: "Web Engineering",
    readTime: "5 min read",
    publishedAt: "2026-11-12",
    excerpt:
      "How Largest Contentful Paint, clean hydration, and mobile-first layouts directly lower cost per acquisition on Google and Meta Ads.",
    relatedServiceSlug: "website-development",
    sections: [
      {
        heading: "The Hidden Tax on Slow Landing Pages",
        body: "Every extra second of mobile load time quietly erodes ad spend efficiency before a visitor ever reads your headline. Even with strong ad creative, sluggish script bundles and unoptimised hero assets inflate bounce rates and depress Quality Scores.",
      },
      {
        heading: "Server-First Rendering & Intentional Motion",
        body: "By rendering core content on the server with Next.js App Router and reserving client hydration for genuinely interactive islands, agencies and brands can deliver rich GSAP and Framer Motion storytelling without sacrificing LCP or INP.",
      },
      {
        heading: "Practical Checklist Before Scaling Ad Spend",
        body: "Audit mobile viewport above-the-fold clarity, verify explicit image dimensions to eliminate layout shift, and ensure your primary CTA is immediately reachable without waiting on heavy third-party widgets.",
      },
    ],
  },
  {
    slug: "local-seo-for-healthcare-and-dental-clinics",
    title: "Local SEO Architecture for Healthcare, Dental & NDIS Providers",
    category: "SEO Strategy",
    readTime: "6 min read",
    publishedAt: "2026-10-28",
    excerpt:
      "Structuring treatment pages, suburb landing architecture, and WCAG accessibility to win high-trust patient and participant enquiries.",
    relatedServiceSlug: "seo",
    sections: [
      {
        heading: "Why Generic Service Pages Underperform",
        body: "Patients rarely search for 'healthcare services'—they search for specific treatments paired with a suburb or city. Grouping ten treatments onto one generic page dilutes topical relevance and confuses both search engines and visitors.",
      },
      {
        heading: "Accessibility as a Ranking & Trust Signal",
        body: "For NDIS and home care providers especially, WCAG 2.2 AA compliance—clear contrast, semantic headings, keyboard-accessible forms—directly impacts usability for participants, families, and support coordinators.",
      },
    ],
  },
  {
    slug: "creative-testing-frameworks-for-meta-ads",
    title: "Creative Velocity: Beating Ad Fatigue in Modern Meta Campaigns",
    category: "Paid Media",
    readTime: "4 min read",
    publishedAt: "2026-10-14",
    excerpt:
      "Why creative hooks outperform micro-targeting in Meta's algorithmic auction—and how to structure weekly creative sprints.",
    relatedServiceSlug: "meta-ads",
    sections: [
      {
        heading: "Creative Is the New Targeting",
        body: "With broader algorithmic delivery and privacy changes, your ad's first three seconds—its visual hook and problem statement—determine who stops scrolling and who converts.",
      },
      {
        heading: "The 3x3 Testing Matrix",
        body: "Instead of tweaking button colours, test three distinct buyer angles across three formats (static proof, carousel breakdown, and short-form video) while keeping Conversions API signal hygiene clean.",
      },
    ],
  },
  {
    slug: "launching-a-uae-venture-digital-readiness",
    title: "UAE Company Formation: Why Digital & KYC Readiness Matters from Day One",
    category: "Global Expansion",
    readTime: "5 min read",
    publishedAt: "2026-09-30",
    excerpt:
      "What founders expanding from India or Australia to Dubai need beyond a trade license—from corporate web credibility to banking readiness.",
    relatedServiceSlug: "uae-company-formation",
    sections: [
      {
        heading: "Mainland vs. Free Zone Clarity",
        body: "Choosing the right UAE jurisdiction depends on where your clients sit, visa requirements, and business activities. Mapping this cleanly upfront avoids costly license amendments later.",
      },
      {
        heading: "The Digital Credibility Gap",
        body: "Corporate banks and enterprise partners routinely inspect a new venture's website, domain email, and public footprint during onboarding. Launching your brand and corporate site alongside formation accelerates trust.",
      },
    ],
  },
  {
    slug: "connecting-ga4-gtm-and-zoho-crm",
    title: "Closing the Loop: Connecting Web Funnels, GA4 & Zoho CRM",
    category: "IT & Analytics",
    readTime: "5 min read",
    publishedAt: "2026-09-15",
    excerpt:
      "Stop optimising ad campaigns for raw form fills—pass qualified pipeline stages back into your analytics and bidding systems.",
    relatedServiceSlug: "it-consulting",
    sections: [
      {
        heading: "Beyond Raw Lead Counts",
        body: "A campaign generating 100 cheap leads that never answer the phone is worse than one generating 20 qualified consultations. Capturing UTM parameters and click IDs into Zoho CRM lets you see true channel ROI.",
      },
    ],
  },
];

export const CAREERS: CareerRole[] = [
  {
    id: "fe-nextjs",
    title: "Senior Frontend Engineer (Next.js & Motion)",
    department: "Engineering",
    location: "Hyderabad / Remote",
    type: "Full-time",
    summary: "Build high-craft, accessible Next.js App Router experiences with GSAP, Framer Motion, and strict TypeScript.",
    skills: ["Next.js", "TypeScript", "Tailwind CSS", "GSAP"],
  },
  {
    id: "perf-marketer",
    title: "Performance Marketing Specialist (Google & Meta)",
    department: "Growth",
    location: "Hyderabad / Hybrid",
    type: "Full-time",
    summary: "Manage multi-region Search, PMax, and Paid Social campaigns for healthcare, real estate, and D2C clients.",
    skills: ["Google Ads", "Meta Ads", "GA4", "CRO"],
  },
  {
    id: "seo-strategist",
    title: "Technical & Local SEO Strategist",
    department: "Growth",
    location: "Hyderabad / Remote",
    type: "Full-time",
    summary: "Lead technical audits, schema implementation, and commercial content clusters for IN, AU, and UAE markets.",
    skills: ["Technical SEO", "Ahrefs", "Search Console", "Content Strategy"],
  },
  {
    id: "virtual-ops",
    title: "Client Operations & Virtual Admin Coordinator",
    department: "Operations",
    location: "Hyderabad (AU/UAE Shift Alignment)",
    type: "Full-time",
    summary: "Support international healthcare, NDIS, and consulting clients with CRM hygiene, scheduling, and onboarding.",
    skills: ["Zoho CRM", "Client Communication", "SOP Management"],
  },
];

export function getArticleBySlug(slug: string): BlogArticle | undefined {
  return BLOG_ARTICLES.find((a) => a.slug === slug);
}
