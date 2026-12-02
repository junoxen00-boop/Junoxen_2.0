import React from "react";
import { PageHero } from "@/components/ui/PageHero";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Privacy Policy (Prototype Notice)",
  description: "Prototype privacy notice for the Junoxen website demonstration.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Privacy Policy" }]}
        eyebrow="Legal & Governance"
        title="Privacy Policy"
        description="How this local prototype handles form inputs and regional preferences."
      />
      <section className="py-16 bg-white text-[#071b33]">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-6 text-sm sm:text-base text-[#475569] leading-relaxed">
          <p>
            This application is a local interactive prototype of the Junoxen
            website. Forms such as Contact, Get a Quote, Consultation Booking,
            and the Project Estimator operate purely as client-side
            demonstrations.
          </p>
          <p>
            No personal information entered into demonstration forms is
            transmitted to external servers, Zoho CRM, or email providers in
            this prototype environment.
          </p>
          <p>
            Regional preferences (India, Australia, UAE) and cookie banner
            acknowledgements are stored locally in your browser via{" "}
            <code>localStorage</code>.
          </p>
        </div>
      </section>
    </>
  );
}
