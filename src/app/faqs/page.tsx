import React from "react";
import { GLOBAL_FAQS } from "@/data/content";
import { PageHero } from "@/components/ui/PageHero";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Frequently Asked Questions",
  description:
    "Answers to common questions about Junoxen's digital marketing, SEO, web development, timelines, ownership, and regional delivery.",
  path: "/faqs",
});

export default function FaqsPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "FAQs" }]}
        eyebrow="Help & Clarity"
        title="Frequently Asked Questions."
        description="Transparent answers on how we work, account ownership, timelines, and pricing."
      />
      <section className="py-16 sm:py-24 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <FaqAccordion items={GLOBAL_FAQS} />
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
