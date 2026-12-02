import type { MetadataRoute } from "next";
import { SITE_INFO } from "@/data/site";
import { SERVICES } from "@/data/services";
import { PROJECTS, CASE_STUDIES } from "@/data/portfolio";
import { INDUSTRIES } from "@/data/industries";
import { BLOG_ARTICLES } from "@/data/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = [
    "/",
    "/about",
    "/team",
    "/growth-framework",
    "/technologies",
    "/careers",
    "/contact",
    "/services",
    "/portfolio",
    "/case-studies",
    "/industries",
    "/demos",
    "/get-a-quote",
    "/book-consultation",
    "/tools/growth-calculator",
    "/tools/website-health-checker",
    "/tools/project-estimator",
    "/faqs",
    "/blog",
    "/privacy-policy",
    "/terms-and-conditions",
    "/cookie-preferences",
  ];

  const dynamicPaths = [
    ...SERVICES.map((s) => `/services/${s.slug}`),
    ...PROJECTS.map((p) => `/portfolio/${p.slug}`),
    ...CASE_STUDIES.map((c) => `/case-studies/${c.slug}`),
    ...INDUSTRIES.map((i) => `/industries/${i.slug}`),
    ...BLOG_ARTICLES.map((a) => `/blog/${a.slug}`),
  ];

  return [...staticPaths, ...dynamicPaths].map((route) => ({
    url: `${SITE_INFO.siteUrl}${route}`,
    lastModified: new Date("2026-12-01"),
  }));
}
