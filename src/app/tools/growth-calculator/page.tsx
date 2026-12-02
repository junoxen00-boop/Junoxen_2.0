import React from "react";
import { PageHero } from "@/components/ui/PageHero";
import { GrowthCalculator } from "@/components/tools/GrowthCalculator";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Digital Business Growth Calculator",
  description:
    "Answer five quick questions about your sector, website status, and 90-day goals to generate a tailored Junoxen digital growth blueprint.",
  path: "/tools/growth-calculator",
});

export default function GrowthCalculatorPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: "Tools" },
          { label: "Growth Calculator" },
        ]}
        eyebrow="Interactive Diagnostic"
        title="Digital Business Growth Calculator."
        description="Generate a tailored, rule-based demonstration recommendation based on your industry, website maturity, and 90-day objectives."
      />
      <section className="py-16 sm:py-24 bg-[#f8fbff]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GrowthCalculator />
        </div>
      </section>
    </>
  );
}
