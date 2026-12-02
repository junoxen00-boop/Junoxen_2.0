export type RegionCode = "IN" | "AU" | "AE";

export interface RegionalInfo {
  code: RegionCode;
  name: string;
  label: string;
  currency: string;
  currencySymbol: string;
  timezone: string;
  phone: string;
  whatsappUrl: string;
  hubNote: string;
  focusServices: string[];
  rateMultiplier: number;
}

export type ServiceHeroVariant =
  | "seo"
  | "google-ads"
  | "meta-ads"
  | "social"
  | "web-dev"
  | "app-dev"
  | "content"
  | "branding"
  | "it-consulting"
  | "virtual-admin"
  | "uae-formation"
  | "digital-marketing"
  | "growth-audit";

export interface ServicePackage {
  name: string;
  tagline: string;
  indicativePriceInr: number;
  billingCycle: string;
  features: string[];
  highlighted?: boolean;
}

export interface ServiceItem {
  slug: string;
  title: string;
  shortTitle: string;
  category: "Marketing" | "Engineering" | "Creative" | "Operations & Global";
  tagline: string;
  summary: string;
  heroVariant: ServiceHeroVariant;
  bentoSpan?: "wide" | "tall" | "normal";
  challenges: string[];
  solutions: string[];
  capabilities: { title: string; description: string }[];
  benefits: { metric: string; label: string }[];
  tools: string[];
  process: { step: string; title: string; description: string }[];
  packages: ServicePackage[];
  relatedSlugs: string[];
  faqs: FaqItem[];
}

export interface ProjectItem {
  slug: string;
  title: string;
  industry: string;
  category: string;
  isConceptDemo: boolean;
  summary: string;
  challenge: string;
  solution: string;
  deliverables: string[];
  techStack: string[];
  accentColor: string;
  illustrativeMetrics: { label: string; value: string }[];
  previewUrlPath: string;
}

export interface CaseStudyItem {
  slug: string;
  title: string;
  sector: string;
  region: string;
  isConceptDemo: boolean;
  headlineMetric: string;
  summary: string;
  challenge: string;
  strategy: string[];
  execution: string[];
  illustrativeOutcomes: { label: string; value: string }[];
  relatedServiceSlugs: string[];
}

export interface IndustryItem {
  slug: string;
  name: string;
  shortName: string;
  summary: string;
  regions: RegionCode[];
  challenges: string[];
  solutions: string[];
  recommendedServices: string[];
  illustrativeImpact: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  roleLabel: string;
  sector: string;
  region: string;
  isIllustrative: true;
}

export interface FaqItem {
  question: string;
  answer: string;
  category?: string;
}

export interface BlogArticle {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  publishedAt: string;
  excerpt: string;
  sections: { heading: string; body: string }[];
  relatedServiceSlug: string;
}

export interface TechCategory {
  category: string;
  items: { name: string; role: string }[];
}

export interface CareerRole {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  summary: string;
  skills: string[];
}

export interface NavLink {
  label: string;
  href: string;
  description?: string;
}
