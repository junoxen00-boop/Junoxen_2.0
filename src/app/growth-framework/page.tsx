import React from "react";
import { PageHero } from "@/components/ui/PageHero";
import { GrowthFrameworkSection } from "@/components/home/GrowthFrameworkSection";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Our Digital Growth Framework",
  description:
    "Discover, Strategise, Build, Grow—Junoxen's 4-stage methodology for predictable digital transformation.",
  path: "/growth-framework",
});

export default function GrowthFrameworkPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Growth Framework" }]}
        eyebrow="Methodology"
        title="Discover. Strategise. Build. Grow."
        description="A structured four-stage operating system that keeps design, engineering, paid media, and CRM aligned to revenue."
      />
      <GrowthFrameworkSection />
      <CtaBanner />
    </>
  );
}
