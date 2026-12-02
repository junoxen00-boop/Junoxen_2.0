import React from "react";
import { PageHero } from "@/components/ui/PageHero";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Terms and Conditions (Prototype Notice)",
  description: "Prototype terms and conditions for the Junoxen website demonstration.",
  path: "/terms-and-conditions",
});

export default function TermsPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Terms & Conditions" }]}
        eyebrow="Legal & Governance"
        title="Terms & Conditions"
        description="Important notes regarding indicative pricing, concept demonstrations, and prototype scope."
      />
      <section className="py-16 bg-white text-[#071b33]">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-6 text-sm sm:text-base text-[#475569] leading-relaxed">
          <p>
            All pricing ranges displayed across service pages and the Project
            Estimator are indicative, non-binding demonstration figures. Final
            project quotations are issued in writing following discovery.
          </p>
          <p>
            Portfolio showcases, case study blueprints, analytics visualisations,
            and sample testimonials marked as Concept Demonstrations or
            Illustrative Samples represent Junoxen design and engineering
            capabilities rather than live client endorsements.
          </p>
        </div>
      </section>
    </>
  );
}
