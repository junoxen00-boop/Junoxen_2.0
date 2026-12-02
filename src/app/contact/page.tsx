import React from "react";
import { Phone, MessageCircle, MapPin, Globe } from "lucide-react";
import { SITE_INFO } from "@/data/site";
import { PageHero } from "@/components/ui/PageHero";
import { LeadCaptureForm } from "@/components/tools/LeadCaptureForm";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Contact Junoxen",
  description:
    "Reach Junoxen in Hyderabad, India or connect with our teams serving India, Australia, and the UAE via phone, WhatsApp, or enquiry form.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Contact Us" }]}
        eyebrow="Get in Touch"
        title="Let's Discuss Your Digital Growth Roadmap."
        description="Connect directly via phone, WhatsApp, or submit a demonstration enquiry below."
      />

      <section className="py-16 sm:py-24 bg-[#f8fbff]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-3xl bg-[#071b33] text-white p-7 space-y-5">
              <h2 className="text-2xl font-bold">Direct Channels</h2>
              <div className="space-y-4 text-sm">
                <a
                  href={SITE_INFO.phoneHref}
                  className="flex items-center gap-3 text-slate-200 hover:text-[#38bdf8]"
                >
                  <Phone className="w-5 h-5 text-[#38bdf8]" />
                  <span>{SITE_INFO.phone}</span>
                </a>
                <a
                  href={SITE_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-slate-200 hover:text-[#38bdf8]"
                >
                  <MessageCircle className="w-5 h-5 text-[#25D366]" />
                  <span>Chat on WhatsApp</span>
                </a>
                <div className="flex items-center gap-3 text-slate-300">
                  <MapPin className="w-5 h-5 text-[#38bdf8]" />
                  <span>Delivery Hub: {SITE_INFO.hubLocation}</span>
                </div>
                <div className="flex items-center gap-3 text-slate-300">
                  <Globe className="w-5 h-5 text-[#38bdf8]" />
                  <span>Markets: India • Australia • UAE</span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <LeadCaptureForm source="contact" submitLabel="Send Demo Message" />
          </div>
        </div>
      </section>
    </>
  );
}
