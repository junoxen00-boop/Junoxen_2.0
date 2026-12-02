import React from "react";
import { PageHero } from "@/components/ui/PageHero";
import { LeadCaptureForm } from "@/components/tools/LeadCaptureForm";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Book a Free Consultation",
  description:
    "Schedule a strategy consultation with Junoxen's digital marketing, web engineering, and UAE expansion specialists.",
  path: "/book-consultation",
});

export default function BookConsultationPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Book Consultation" }]}
        eyebrow="Strategy Session"
        title="Book a Free Initial Strategy Consultation."
        description="Align with our specialists across India, Australia, or UAE timezones to review your website, acquisition channels, and growth goals."
      />
      <section className="py-16 sm:py-24 bg-[#f8fbff]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <LeadCaptureForm
            source="consultation"
            submitLabel="Confirm Demo Consultation Request"
          />
        </div>
      </section>
    </>
  );
}
