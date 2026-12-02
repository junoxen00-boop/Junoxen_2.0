import React from "react";
import { PageHero } from "@/components/ui/PageHero";
import { WebsiteHealthChecker } from "@/components/tools/WebsiteHealthChecker";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Website Health Checker (Demo)",
  description:
    "Validate your website URL and preview a structured demonstration report covering performance, mobile UX, SEO, accessibility, and security.",
  path: "/tools/website-health-checker",
});

export default function WebsiteHealthCheckerPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: "Tools" },
          { label: "Website Health Checker" },
        ]}
        eyebrow="Demonstration Diagnostic"
        title="Website Health Checker."
        description="Preview how Junoxen evaluates Core Web Vitals, mobile ergonomics, technical SEO, and accessibility using a local demonstration report."
      />
      <section className="py-16 sm:py-24 bg-[#f8fbff]">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <WebsiteHealthChecker />
        </div>
      </section>
    </>
  );
}
