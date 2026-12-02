import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CASE_STUDIES } from "@/data/portfolio";
import { PageHero } from "@/components/ui/PageHero";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Case Studies & Growth Blueprints",
  description:
    "Structured concept case studies demonstrating Junoxen's methodology across Dental, NDIS, UAE Expansion, and Interior Design.",
  path: "/case-studies",
});

export default function CaseStudiesPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Case Studies" }]}
        eyebrow="Concept Blueprints"
        title="How Strategy, Engineering & Paid Media Compound."
        description="Detailed concept case blueprints showing how we diagnose bottlenecks and engineer measurable growth systems."
      />

      <section className="py-16 sm:py-24 bg-[#f8fbff]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-6">
          {CASE_STUDIES.map((cs) => (
            <Link
              key={cs.slug}
              href={`/case-studies/${cs.slug}`}
              className="group rounded-3xl border border-[#dbeafe] bg-white p-7 sm:p-8 flex flex-col justify-between hover:border-[#0b5cab] hover:shadow-lg transition-all"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs mb-3">
                  <span className="font-semibold text-[#0b5cab]">{cs.sector}</span>
                  <span className="font-mono text-slate-500">{cs.region}</span>
                </div>
                <h2 className="text-2xl font-bold text-[#071b33] group-hover:text-[#0b5cab] transition-colors mb-3">
                  {cs.title}
                </h2>
                <p className="text-sm text-[#475569] leading-relaxed mb-4">
                  {cs.summary}
                </p>
                <div className="inline-block rounded-full bg-[#eef7ff] px-3.5 py-1.5 text-xs font-semibold text-[#0b5cab]">
                  {cs.headlineMetric}
                </div>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-[#0b5cab]">
                <span>Read Case Blueprint</span>
                <ArrowUpRight className="w-4 h-4" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
