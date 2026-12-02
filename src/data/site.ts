import type { RegionalInfo, RegionCode, NavLink } from "@/types";

export const SITE_INFO = {
  name: "Junoxen",
  tagline: "IT, Digital Marketing & Global Business Growth Agency",
  siteUrl: "https://junoxen.com",
  phone: "+91 79893 30153",
  phoneHref: "tel:+917989330153",
  whatsappUrl: "https://wa.me/917989330153",
  hubLocation: "Hyderabad, India",
  serviceMarkets: ["India", "Australia", "UAE"],
  socials: {
    facebook: "https://www.facebook.com/junoxen",
    instagram: "https://www.instagram.com/junoxen",
    linkedin: "https://www.linkedin.com/company/junoxen/",
    youtube: "https://youtube.com/@junoxen?si=HZzX_abhLQD6SwjA",
  },
} as const;

export const REGIONS: Record<RegionCode, RegionalInfo> = {
  IN: {
    code: "IN",
    name: "India",
    label: "India (HQ Hub)",
    currency: "INR",
    currencySymbol: "₹",
    timezone: "IST (UTC+5:30)",
    phone: "+91 79893 30153",
    whatsappUrl: "https://wa.me/917989330153",
    hubNote: "Primary engineering & performance marketing delivery hub in Hyderabad, India.",
    focusServices: [
      "Full-Stack Web & App Development",
      "SEO & Performance Marketing",
      "IT Consulting & Automation",
    ],
    rateMultiplier: 1,
  },
  AU: {
    code: "AU",
    name: "Australia",
    label: "Australia",
    currency: "AUD",
    currencySymbol: "A$",
    timezone: "AEST / AEDT",
    phone: "+91 79893 30153",
    whatsappUrl: "https://wa.me/917989330153",
    hubNote: "Dedicated remote delivery for Australian healthcare, NDIS, dental, and SMB brands.",
    focusServices: [
      "NDIS & Healthcare Digital Growth",
      "Dental & Home Care SEO",
      "Virtual Admin & Web Platforms",
    ],
    rateMultiplier: 0.022,
  },
  AE: {
    code: "AE",
    name: "UAE",
    label: "UAE / Dubai",
    currency: "AED",
    currencySymbol: "AED ",
    timezone: "GST (UTC+4)",
    phone: "+91 79893 30153",
    whatsappUrl: "https://wa.me/917989330153",
    hubNote: "Supporting Dubai & UAE ventures with company formation advisory, branding, and digital scale.",
    focusServices: [
      "UAE Company Formation",
      "Real Estate & Luxury Lead Gen",
      "Enterprise Web & Branding",
    ],
    rateMultiplier: 0.045,
  },
};

export function formatIndicativePrice(inrAmount: number, region: RegionCode): string {
  const info = REGIONS[region];
  const raw = inrAmount * info.rateMultiplier;
  if (region === "IN") {
    return `${info.currencySymbol}${Math.round(raw).toLocaleString("en-IN")}`;
  }
  const rounded = Math.ceil(raw / 50) * 50;
  return `${info.currencySymbol}${rounded.toLocaleString("en-US")}`;
}

export const MAIN_NAV: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Industries", href: "/industries" },
  { label: "Tools", href: "/tools/growth-calculator" },
  { label: "About", href: "/about" },
  { label: "Insights", href: "/blog" },
];

export const MEGA_MENU_GROUPS = [
  {
    title: "Growth & Acquisition",
    items: [
      { label: "Digital Marketing", href: "/services/digital-marketing", description: "Full-funnel acquisition & retention" },
      { label: "Search Engine Optimisation", href: "/services/seo", description: "Technical, local & authority SEO" },
      { label: "Google Ads", href: "/services/google-ads", description: "High-intent Search & Performance Max" },
      { label: "Meta Ads", href: "/services/meta-ads", description: "Paid social creative & conversion" },
      { label: "Social Media Marketing", href: "/services/social-media-marketing", description: "Brand storytelling & community" },
      { label: "Content Marketing", href: "/services/content-marketing", description: "Editorial systems that convert" },
    ],
  },
  {
    title: "Engineering & Creative",
    items: [
      { label: "Website Development", href: "/services/website-development", description: "Next.js, WordPress & high-speed sites" },
      { label: "App Development", href: "/services/app-development", description: "iOS, Android & Flutter products" },
      { label: "Branding & Creative", href: "/services/branding", description: "Visual identity & design systems" },
      { label: "Digital Growth Audit", href: "/services/digital-growth-audit", description: "Deep-dive UX, SEO & funnel review" },
    ],
  },
  {
    title: "Operations & Global Expansion",
    items: [
      { label: "IT Consulting", href: "/services/it-consulting", description: "Cloud, CRM & workflow architecture" },
      { label: "Virtual Admin", href: "/services/virtual-admin", description: "Dedicated remote operations support" },
      { label: "UAE Company Formation", href: "/services/uae-company-formation", description: "Mainland & Free Zone setup guidance" },
    ],
  },
];

export const FOOTER_COMPANY_LINKS: NavLink[] = [
  { label: "About Junoxen", href: "/about" },
  { label: "Our Team", href: "/team" },
  { label: "Growth Framework", href: "/growth-framework" },
  { label: "Technologies", href: "/technologies" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Live Demos", href: "/demos" },
  { label: "Careers", href: "/careers" },
  { label: "Contact Us", href: "/contact" },
];

export const FOOTER_TOOL_LINKS: NavLink[] = [
  { label: "Growth Calculator", href: "/tools/growth-calculator" },
  { label: "Website Health Checker", href: "/tools/website-health-checker" },
  { label: "Project Estimator", href: "/tools/project-estimator" },
  { label: "Book a Consultation", href: "/book-consultation" },
  { label: "Get a Quote", href: "/get-a-quote" },
  { label: "FAQs", href: "/faqs" },
];
