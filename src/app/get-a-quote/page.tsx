import React from "react";
import { PageHero } from "@/components/ui/PageHero";
import { LeadCaptureForm } from "@/components/tools/LeadCaptureForm";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Get a Quote",
  description:
    "Request a tailored project proposal from Junoxen for web development, SEO, Google & Meta Ads, branding, virtual admin, or UAE formation.",
  path: "/get-a-quote",
});

export default function GetAQuotePage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Get a Quote" }]}
        eyebrow="Proposal Request"
        title="Request a Custom Scope & Investment Proposal."
        description="Share your priorities and timeline—our team prepares structured milestone and retainer options."
      />
      <section className="py-16 sm:py-24 bg-[#f8fbff]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <LeadCaptureForm source="quote" submitLabel="Request Demo Quote" />
        </div>
      </section>
    </>
  );
}
