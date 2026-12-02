import React from "react";
import { PageHero } from "@/components/ui/PageHero";
import { LiveWebsiteDemos } from "@/components/tools/LiveWebsiteDemos";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Live Website Demonstrations",
  description:
    "Switch between desktop, tablet, and mobile concept previews across Dental, Interior Design, Healthcare, Corporate, Real Estate, and E-Commerce.",
  path: "/demos",
});

export default function DemosPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Live Demos" }]}
        eyebrow="Interactive Showcase"
        title="Live Website Concept Demonstrations."
        description="Select an industry below and switch between Desktop, Tablet, and Mobile preview modes."
      />
      <section className="py-16 sm:py-24 bg-[#f8fbff]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <LiveWebsiteDemos />
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
