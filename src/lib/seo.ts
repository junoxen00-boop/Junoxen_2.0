import type { Metadata } from "next";
import { SITE_INFO } from "@/data/site";

export function buildMetadata({
  title,
  description,
  path = "/",
}: {
  title: string;
  description: string;
  path?: string;
}): Metadata {
  const fullTitle = title.includes("Junoxen") ? title : `${title} | Junoxen`;
  const canonical = `${SITE_INFO.siteUrl}${path}`;

  return {
    title: fullTitle,
    description,
    // Prototype protection: prevent indexing of local/preview builds
    robots: {
      index: false,
      follow: false,
      googleBot: {
        index: false,
        follow: false,
      },
    },
    alternates: {
      canonical,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: canonical,
      siteName: SITE_INFO.name,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}

export function getOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_INFO.name,
    url: SITE_INFO.siteUrl,
    telephone: SITE_INFO.phone,
    sameAs: [
      SITE_INFO.socials.facebook,
      SITE_INFO.socials.instagram,
      SITE_INFO.socials.linkedin,
      SITE_INFO.socials.youtube,
    ],
    areaServed: ["IN", "AU", "AE"],
  };
}
