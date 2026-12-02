import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { WHY_CHOOSE_JUNOXEN } from "@/data/content";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "About Junoxen",
  description:
    "Learn about Junoxen—an IT, digital marketing, and business consulting agency headquartered in Hyderabad, serving India, Australia, and the UAE.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "About Us" }]}
        eyebrow="Our Story & Positioning"
        title="Unifying Engineering, Marketing & Operations for Modern Businesses."
        description="Headquartered in Hyderabad, India, Junoxen helps startups, SMBs, and enterprises build scalable digital infrastructure across India, Australia, and the UAE."
      />

      <section className="py-16 sm:py-24 bg-white text-[#071b33]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-5 text-base text-[#475569] leading-relaxed">
              <h2 className="text-3xl font-bold text-[#071b33]">
                Why We Built a Cross-Disciplinary Agency
              </h2>
              <p>
                Growing businesses rarely fail from a lack of tools—they stall when
                their website agency, SEO vendor, paid media buyer, and admin
                operations work in separate silos.
              </p>
              <p>
                At Junoxen, we bring full-stack web & mobile engineering, technical
                SEO, Google & Meta performance marketing, branding, IT consulting,
                virtual administration, and UAE company formation guidance under one
                accountable roof.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  href="/team"
                  className="inline-flex items-center gap-2 rounded-full bg-[#071b33] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0b5cab]"
                >
                  Meet Our Disciplines <ArrowUpRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/growth-framework"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-[#071b33] hover:border-[#0b5cab]"
                >
                  Our Growth Framework
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-3xl bg-[#071b33] text-white p-7 space-y-4">
              <div className="text-xs font-mono text-[#38bdf8]">GLOBAL DELIVERY FOOTPRINT</div>
              <div className="space-y-3 text-sm">
                <div className="rounded-2xl bg-white/5 border border-white/10 p-4">
                  <div className="font-bold">Hyderabad, India (HQ)</div>
                  <div className="text-xs text-slate-300 mt-1">
                    Core engineering, SEO, creative & performance marketing hub.
                  </div>
                </div>
                <div className="rounded-2xl bg-white/5 border border-white/10 p-4">
                  <div className="font-bold">Australia</div>
                  <div className="text-xs text-slate-300 mt-1">
                    Healthcare, dental, NDIS & home care digital growth and virtual admin.
                  </div>
                </div>
                <div className="rounded-2xl bg-white/5 border border-white/10 p-4">
                  <div className="font-bold">UAE / Dubai</div>
                  <div className="text-xs text-slate-300 mt-1">
                    UAE company formation advisory, real estate & enterprise launchpads.
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {WHY_CHOOSE_JUNOXEN.map((w) => (
              <div key={w.number} className="rounded-3xl border border-[#dbeafe] bg-[#f8fbff] p-6">
                <span className="font-mono text-xs font-bold text-[#0b5cab]">{w.number}</span>
                <h3 className="text-lg font-bold mt-2 mb-2">{w.title}</h3>
                <p className="text-sm text-[#475569]">{w.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
